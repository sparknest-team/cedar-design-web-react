"use client";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { eventOriginatesWithin } from "../_utils/event-origin";
import {forwardRef,Fragment,useCallback,useImperativeHandle,useRef,useState,type AriaAttributes,type ReactNode,type Ref} from "react";
import {IconClose,IconDownload,IconEye,IconPlus,IconRefresh,IconUpload} from "@cedar-design/icons-react";
import {elevationClass} from "@cedar-design/shared-react";
import type {SemanticStatus} from "../_utils/constant";
import {useRippleRef} from "../ripple";
import {useFormField,mergeDescription,useFormErrorDescription} from "../form/context";
import {fieldReadClass} from "../_components/field-edit-mode";
import {useConfig} from "../config-provider/context";
import {useI18n} from "../locale/runtime";
import {uploadDefault} from "../locale/defaults/upload";
import {Loading} from "../loading";
import {ImagePreviewGroup,type ImagePreviewGroupProps} from "../image";
import {Drawer,type DrawerProps} from "../drawer";
import {formatVideoDuration,isVideo} from "./utils/video-duration";
import {usePendingFeedback} from "./use-pending-feedback";
import {useUploadTrigger} from "./use-upload-trigger";
import {useUploadControl,type UploadUseUploaderOptions} from "./use-uploader";
import type {UploadActionUrlContext,UploadBeforeDownload,UploadBeforePreview,UploadCapture,UploadIsImage,UploadItemSlotProps,UploadExpose,UploadFileItem,UploadListType,UploadImageFit,UploadPreviewEvent,UploadResolveUrl,UploadStyleProps,UploadTriggerPosition,UploadTriggerSlotProps} from "./interfaces";

export interface DirectUploadProps extends Omit<UploadUseUploaderOptions,"onPreview">,UploadStyleProps,AriaAttributes {
  id?:string;
  ref?:Ref<UploadExpose>;
  status?:SemanticStatus;
  readPretty?:boolean;
  emptyText?:string;
  emptyValues?:readonly unknown[];
  renderRead?:(scope:{value:UploadFileItem[]|null;text:string})=>ReactNode;
  isImage?:UploadIsImage;
  preview?:boolean;
  previewProps?:Partial<ImagePreviewGroupProps>;
  showPreviewButton?:boolean;
  listType?:UploadListType;
  imageFit?:UploadImageFit;
  popupContainer?:DrawerProps["popupContainer"];
  resolveUrl?:UploadResolveUrl;
  beforePreview?:UploadBeforePreview;
  beforeDownload?:UploadBeforeDownload;
  onPreview?:(file:UploadFileItem,event:UploadPreviewEvent)=>void;
  onDownload?:(file:UploadFileItem,context:UploadActionUrlContext)=>void;
  capture?:UploadCapture;
  elevation?:boolean | number;
  ripple?:boolean;
  renderRemoveButton?:(scope:UploadItemSlotProps)=>ReactNode;
  draggable?:boolean;
  reupload?:boolean;
  beforeChoose?:(event:Event)=>boolean|void|Promise<boolean|void>;
  initialTriggerInteractive?:boolean;
  renderTrigger?:(scope:UploadTriggerSlotProps)=>ReactNode;
  triggerPosition?:UploadTriggerPosition;
  showFileList?:boolean;
  showUploadButton?:boolean;
  showCancelButton?:boolean;
  showRemoveButton?:boolean;
  showRetryButton?:boolean;
  showDownloadButton?:boolean;
  renderItem?:(scope:UploadItemSlotProps)=>ReactNode;
}
type PreviewState = (
  {kind:"video";src?:string} | {
    kind:"images";
    images:string[];
    files:UploadFileItem[];
    index:number;
    revision:number;
  }
);
const IMAGE_EXT_RE = /\.(png|jpe?g|gif|webp|svg|avif|bmp|ico|jfif|heic|heif)$/i;
function isFileReady(file:UploadFileItem) {
  return !["reading","uploading","error","canceled"].includes(file.status);
}
function classifyExt(input:string,isUrl:boolean):"image" | "non-image" | "unknown" {
  const clean=input.split(/[?#]/)[0] || "";
  const pathOnly=isUrl && /^[a-z][a-z0-9+.-]*:\/\//i.test(clean)
    ? clean.replace(/^[a-z][a-z0-9+.-]*:\/\/[^/]*/i,"")
    : clean;
  const base=pathOnly.split("/").pop() || "";
  if(IMAGE_EXT_RE.test(base))return "image";
  if(base.indexOf(".")>0 && /\.[a-z][a-z0-9]{0,7}$/i.test(base))return "non-image";
  return "unknown";
}
function detectIsImage(
  file:UploadFileItem,
  options:{
    isImageProp?:UploadIsImage;
    pictureMode:boolean;
    failedThumb:boolean;
    extraUrl?:string;
    resolvedThumb?:string;
    cachedPreview?:string;
  },
):boolean {
  if(isVideo(file))return false;
  if(typeof file.isImage==="boolean")return file.isImage;
  if(typeof options.isImageProp==="boolean")return options.isImageProp;
  if(typeof options.isImageProp==="function")return Boolean(options.isImageProp(file));
  if(file.thumbnailUrl)return true;
  if(file.type)return file.type.startsWith("image/");
  const candidates=[options.extraUrl,options.resolvedThumb,options.cachedPreview,file.url].filter(Boolean) as string[];
  for(const u of candidates){
    if(u.startsWith("data:"))return u.startsWith("data:image/");
  }
  if(file.name){
    const c=classifyExt(file.name,false);
    if(c==="image")return true;
    if(c==="non-image")return false;
  }
  for(const u of candidates){
    const c=classifyExt(u,true);
    if(c==="image")return true;
    if(c==="non-image")return false;
  }
  if(options.pictureMode)return !options.failedThumb;
  return false;
}
function fileThumbSignature(file:UploadFileItem) {
  return `${file.url ?? ""}\0${file.thumbnailUrl ?? ""}\0${file.name ?? ""}\0${file.type ?? ""}\0${String(file.isImage)}`;
}
function withPreviewUrl(baseEvent:UploadPreviewEvent,url:string|undefined):UploadPreviewEvent {
  return {
    originalEvent:baseEvent.originalEvent,
    url,
    get defaultPrevented(){return baseEvent.defaultPrevented;},
    preventDefault(){baseEvent.preventDefault();},
  };
}
function formatSize(size?:number) {
  if(size===undefined)return "";
  if(size<1024)return size+" B";
  if(size<1048576)return (size/1024).toFixed(1)+" KB";
  return (size/1048576).toFixed(1)+" MB";
}

type UploadControlProps = DirectUploadProps & {
  canInteract?: () => boolean;
  cancelDraftRef?: { current: (() => void) | null };
  previewClass?:string;
  onEditorPending?:(pending:boolean)=>void;
  keepUrl?:(url:string)=>boolean;
};
export const DirectUpload = forwardRef<UploadExpose, UploadControlProps>(function DirectUpload(props, ref) {
  const config=useConfig();
  const {settings,controlId}=useFormField(props.id);
  const {describe}=useFormErrorDescription();
  const {t}=useI18n(uploadDefault);
  const reading=props.readPretty ?? settings.readPretty ?? false;
  const disabled=reading || (props.disabled ?? settings.disabled);
  const readOnly=props.readOnly ?? settings.readOnly;
  const status=props.status ?? settings.status;
  const blocked=!!(disabled || readOnly);
  const actionFeedback=usePendingFeedback();
  const liveRef=useRef(true);
  const chooseGenRef=useRef(0);
  const [resolvedThumbs,setResolvedThumbs]=useState<Record<string,string>>({});
  const resolvedThumbsRef=useRef(resolvedThumbs);
  const [failedThumbUids,setFailedThumbUids]=useState<Set<string>>(()=>new Set());
  const failedThumbUidsRef=useRef(failedThumbUids);
  const thumbSignaturesRef=useRef(new Map<string,string>());
  const resolvedPreviewsRef=useRef(new Map<string,string>());
  const previewSourcesRef=useRef(new Map<string,string>());
  const handedToPreviewGroupRef=useRef(new Map<string,string>());
  const retriedThumbsRef=useRef(new Set<string>());
  const autoThumbsRef=useRef(new Set<string>());
  const thumbGenRef=useRef(0);
  const prevResolveDepsRef=useRef({resolveUrl:props.resolveUrl,isImage:props.isImage});
  const previewingUidsRef=useRef(new Set<string>());
  const [downloadingUids,setDownloadingUids]=useState<Set<string>>(()=>new Set());
  const downloadingSetRef=useRef(new Set<string>());
  const pictureMode=!!props.listType && props.listType!=="text";
  function previewSourceKey(file:UploadFileItem) {
    return `${file.url ?? ""}\0${file.thumbnailUrl ?? ""}`;
  }
  function getPreviewCache(file:UploadFileItem) {
    const key=previewSourceKey(file);
    if(previewSourcesRef.current.get(file.uid)!==key){
      resolvedPreviewsRef.current.delete(file.uid);
      previewSourcesRef.current.delete(file.uid);
      handedToPreviewGroupRef.current.delete(file.uid);
      return undefined;
    }
    return resolvedPreviewsRef.current.get(file.uid);
  }
  function clearPreviewCacheFor(uid:string) {
    resolvedPreviewsRef.current.delete(uid);
    previewSourcesRef.current.delete(uid);
    handedToPreviewGroupRef.current.delete(uid);
  }
  function setPreviewCache(file:UploadFileItem,url:string) {
    previewSourcesRef.current.set(file.uid,previewSourceKey(file));
    resolvedPreviewsRef.current.set(file.uid,url);
  }
  function markThumbFailed(uid:string) {
    if(!liveRef.current || failedThumbUidsRef.current.has(uid))return;
    const next=new Set(failedThumbUidsRef.current);
    next.add(uid);
    failedThumbUidsRef.current=next;
    setFailedThumbUids(next);
  }
  function clearFailedThumbs() {
    if(failedThumbUidsRef.current.size===0)return;
    const emptySet=new Set<string>();
    failedThumbUidsRef.current=emptySet;
    if(liveRef.current)setFailedThumbUids(emptySet);
  }
  function checkIsImage(file:UploadFileItem,extraUrl?:string) {
    return detectIsImage(file,{
      isImageProp:props.isImage,
      pictureMode:Boolean(props.listType && props.listType!=="text"),
      failedThumb:failedThumbUidsRef.current.has(file.uid),
      extraUrl,
      resolvedThumb:resolvedThumbsRef.current[file.uid],
      cachedPreview:getPreviewCache(file),
    });
  }
  useLayoutEffect(()=>{
    resolvedThumbsRef.current=resolvedThumbs;
  },[resolvedThumbs]);
  useLayoutEffect(()=>{
    failedThumbUidsRef.current=failedThumbUids;
  },[failedThumbUids]);
  useLayoutEffect(()=>{
    const live=liveRef;
    const thumbGen=thumbGenRef;
    const chooseGen=chooseGenRef;
    const previewingUids=previewingUidsRef.current;
    const downloadingSet=downloadingSetRef.current;
    const resolvedPreviews=resolvedPreviewsRef.current;
    const previewSources=previewSourcesRef.current;
    const handedToPreviewGroup=handedToPreviewGroupRef.current;
    const thumbSignatures=thumbSignaturesRef.current;
    live.current=true;
    return ()=>{
      live.current=false;
      chooseGen.current++;
      thumbGen.current++;
      previewingUids.clear();
      downloadingSet.clear();
      resolvedPreviews.clear();
      previewSources.clear();
      handedToPreviewGroup.clear();
      thumbSignatures.clear();
    };
  },[]);
  useLayoutEffect(()=>{
    const prev=prevResolveDepsRef.current;
    if(prev.resolveUrl!==props.resolveUrl || prev.isImage!==props.isImage){
      prevResolveDepsRef.current={resolveUrl:props.resolveUrl,isImage:props.isImage};
      autoThumbsRef.current.clear();
      retriedThumbsRef.current.clear();
      resolvedPreviewsRef.current.clear();
      previewSourcesRef.current.clear();
      handedToPreviewGroupRef.current.clear();
      clearFailedThumbs();
      thumbGenRef.current++;
    }
  },[props.resolveUrl,props.isImage]);
  const [media,setMedia]=useState<PreviewState|null>(null);
  const lease=useRef<(()=>void)|undefined>(undefined);
  const revision=useRef(0);
  function closePreview(){
    revision.current++;
    handedToPreviewGroupRef.current.clear();
    lease.current?.();
    lease.current=undefined;
    setMedia(null);
  }
  const uploader=useUploadControl({...props,disabled,readOnly,onPreview:(file,baseEvent,isCurrent)=>{
    const version=revision.current;
    if(!props.resolveUrl && !props.beforePreview){
      const thumbs=resolvedThumbsRef.current;
      const resolvedUrl=file.url || file.thumbnailUrl || thumbs[file.uid];
      const event=withPreviewUrl(baseEvent,resolvedUrl);
      props.onPreview?.(file,event);
      if(event.defaultPrevented || props.preview===false || !isCurrent() || version!==revision.current)return;
      closePreview();
      if(isVideo(file)){
        lease.current=uploader.retainUrls([file.uid]);
        setMedia({kind:"video",src:file.url});
        return;
      }
      if(!checkIsImage(file,resolvedUrl)){
        if(resolvedUrl && typeof window!=="undefined")window.open(resolvedUrl,"_blank","noopener,noreferrer");
        return;
      }
      if(!resolvedUrl)return;
      const images=uploader.getFiles().filter(item=>Boolean(item.url || item.thumbnailUrl || thumbs[item.uid]) && !isVideo(item) && checkIsImage(item));
      const selected=images.findIndex(item=>item.uid===file.uid);
      const listed=selected>=0;
      const galleryFiles=listed ? images : [file];
      lease.current=uploader.retainUrls(galleryFiles.map(item=>item.uid));
      setMedia({
        kind:"images", revision:revision.current,
        files:galleryFiles,
        images:listed ? images.map(item=>(item.url || item.thumbnailUrl || thumbs[item.uid])!) : [resolvedUrl],
        index:listed ? selected : 0,
      });
      return;
    }
    if(previewingUidsRef.current.has(file.uid))return;
    previewingUidsRef.current.add(file.uid);
    void Promise.resolve(actionFeedback.track(async()=>{
      const videoFile=isVideo(file);
      const cachedPreview=!videoFile && checkIsImage(file) ? getPreviewCache(file) : undefined;
      let resolvedUrl=cachedPreview || file.url || file.thumbnailUrl || resolvedThumbsRef.current[file.uid];
      if(props.resolveUrl && !cachedPreview){
        const next=await props.resolveUrl(file,{action:"preview"});
        if(next){
          resolvedUrl=next;
          if(!videoFile && liveRef.current && checkIsImage(file,next))setPreviewCache(file,next);
        }
      }
      if(!isCurrent() || version!==revision.current)return null;
      if(props.beforePreview){
        const allowed=await props.beforePreview(file,{url:resolvedUrl});
        if(allowed===false)return null;
      }
      if(!isCurrent() || version!==revision.current)return null;
      return {resolvedUrl};
    })).then(outcome=>{
      previewingUidsRef.current.delete(file.uid);
      if(!outcome || !isCurrent() || version!==revision.current)return;
      const {resolvedUrl}=outcome;
      const event=withPreviewUrl(baseEvent,resolvedUrl);
      props.onPreview?.(file,event);
      if(event.defaultPrevented || props.preview===false || !isCurrent() || version!==revision.current)return;
      closePreview();
      if(isVideo(file)){
        lease.current=uploader.retainUrls([file.uid]);
        setMedia({kind:"video",src:resolvedUrl});
        return;
      }
      const thumbs=resolvedThumbsRef.current;
      if(!checkIsImage(file,resolvedUrl)){
        if(resolvedUrl && typeof window!=="undefined")window.open(resolvedUrl,"_blank","noopener,noreferrer");
        return;
      }
      const canResolveGallery=Boolean(props.resolveUrl);
      if(!resolvedUrl && !canResolveGallery)return;
      const images=uploader.getFiles().filter(item=>
        !isVideo(item) &&
        (item.uid===file.uid ? checkIsImage(item,resolvedUrl) : checkIsImage(item)) &&
        (Boolean(getPreviewCache(item) || item.url || item.thumbnailUrl || thumbs[item.uid]) || (canResolveGallery && isFileReady(item))),
      );
      const selected=images.findIndex(item=>item.uid===file.uid);
      const listed=selected>=0;
      if(!listed && !resolvedUrl)return;
      const galleryFiles=listed ? images : [file];
      const activeIdx=listed ? selected : 0;
      lease.current=uploader.retainUrls(galleryFiles.map(item=>item.uid));
      setMedia({
        kind:"images", revision:revision.current,
        files:galleryFiles,
        images:listed
          ? images.map((item,idx)=>idx===selected
              ? (resolvedUrl ?? getPreviewCache(item) ?? item.url ?? item.thumbnailUrl ?? thumbs[item.uid] ?? "")
              : (getPreviewCache(item) || item.url || item.thumbnailUrl || thumbs[item.uid] || ""))
          : [resolvedUrl!],
        index:activeIdx,
      });
    }).catch(()=>{
      previewingUidsRef.current.delete(file.uid);
    });
  },onChange:(files,file)=>{
    props.onChange?.(files,file);settings.notify?.("change");
  }},!reading,props.keepUrl);
  useLayoutEffect(()=>{
    const fileMap=new Map(uploader.fileList.map(item=>[item.uid,item]));
    for(const key of autoThumbsRef.current)if(!fileMap.has(key.split("\0")[0]!))autoThumbsRef.current.delete(key);
    for(const key of retriedThumbsRef.current)if(!fileMap.has(key.split("\0")[0]!))retriedThumbsRef.current.delete(key);
    for(const [uid,sourceKey] of previewSourcesRef.current){
      const current=fileMap.get(uid);
      if(!current || previewSourceKey(current)!==sourceKey){
        clearPreviewCacheFor(uid);
      }
    }
    if(failedThumbUidsRef.current.size>0){
      let changed=false;
      const nextFailed=new Set(failedThumbUidsRef.current);
      for(const uid of nextFailed){
        const current=fileMap.get(uid);
        if(!current || thumbSignaturesRef.current.get(uid)!==fileThumbSignature(current)){
          nextFailed.delete(uid);
          changed=true;
        }
      }
      if(changed){
        failedThumbUidsRef.current=nextFailed;
        setFailedThumbUids(nextFailed);
      }
    }
    thumbSignaturesRef.current=new Map(uploader.fileList.map(item=>[item.uid,fileThumbSignature(item)]));
    if(reading || props.showFileList===false || !pictureMode || !props.resolveUrl)return;
    const resolveFn=props.resolveUrl;
    const gen=thumbGenRef.current;
    for(const file of uploader.fileList){
      const isImg=detectIsImage(file,{
        isImageProp:props.isImage,
        pictureMode,
        failedThumb:failedThumbUidsRef.current.has(file.uid),
        resolvedThumb:resolvedThumbsRef.current[file.uid],
        cachedPreview:getPreviewCache(file),
      });
      if(file.thumbnailUrl || file.url || resolvedThumbsRef.current[file.uid] || !isFileReady(file) || !isImg)continue;
      const key=`${file.uid}\0${file.name ?? ""}`;
      if(autoThumbsRef.current.has(key))continue;
      autoThumbsRef.current.add(key);
      void Promise.resolve().then(()=>resolveFn(file,{action:"thumbnail"})).then(next=>{
        if(!liveRef.current || thumbGenRef.current!==gen || !next)return;
        setResolvedThumbs(prev=>prev[file.uid]===next ? prev : {...prev,[file.uid]:next});
      }).catch(()=>undefined);
    }
  },[reading,props.showFileList,pictureMode,props.resolveUrl,props.isImage,uploader.fileList]);
  function handleThumbError(file:UploadFileItem,failedSrc:string|undefined){
    const resolveFn=props.resolveUrl;
    if(!resolveFn){
      markThumbFailed(file.uid);
      return;
    }
    const retryKey=`${file.uid}\0${file.thumbnailUrl ?? ""}\0${file.url ?? ""}`;
    if(retriedThumbsRef.current.has(retryKey)){
      markThumbFailed(file.uid);
      return;
    }
    retriedThumbsRef.current.add(retryKey);
    const gen=thumbGenRef.current;
    void Promise.resolve().then(()=>resolveFn(file,{action:"thumbnail"})).then(next=>{
      if(!liveRef.current || thumbGenRef.current!==gen)return;
      if(!next || next===failedSrc){
        markThumbFailed(file.uid);
        return;
      }
      setResolvedThumbs(prev=>({...prev,[file.uid]:next}));
    }).catch(()=>{
      if(liveRef.current && thumbGenRef.current===gen)markThumbFailed(file.uid);
    });
  }
  function handleManagedDownload(file:UploadFileItem,ownerDoc:Document){
    if(disabled || downloadingSetRef.current.has(file.uid))return;
    downloadingSetRef.current.add(file.uid);
    setDownloadingUids(prev=>{const next=new Set(prev);next.add(file.uid);return next;});
    void Promise.resolve(actionFeedback.track(async()=>{
      let targetUrl=file.url;
      if(props.resolveUrl){
        const resolved=await props.resolveUrl(file,{action:"download"});
        if(resolved)targetUrl=resolved;
      }
      if(!liveRef.current)return null;
      if(props.beforeDownload){
        const allowed=await props.beforeDownload(file,{url:targetUrl});
        if(allowed===false)return null;
      }
      if(!liveRef.current)return null;
      return {targetUrl};
    })).then(outcome=>{
      if(!outcome || !liveRef.current)return;
      const {targetUrl}=outcome;
      if(targetUrl){
        const a=ownerDoc.createElement("a");
        a.href=targetUrl;
        a.download=file.name ?? "";
        a.target="_blank";
        a.rel="noopener noreferrer";
        a.click();
      }
      props.onDownload?.(file,{url:targetUrl});
    }).catch(()=>undefined).finally(()=>{
      downloadingSetRef.current.delete(file.uid);
      if(liveRef.current){
        setDownloadingUids(prev=>{
          if(!prev.has(file.uid))return prev;
          const next=new Set(prev);
          next.delete(file.uid);
          return next;
        });
      }
    });
  }
  const onPending=props.onEditorPending;
  useLayoutEffect(()=>{onPending?.(uploader.editorPending);},[onPending,uploader.editorPending]);
  useLayoutEffect(()=>()=>onPending?.(false),[onPending]);
  if(reading && media)setMedia(null);
  useLayoutEffect(()=>{
    const cancelDraft=props.cancelDraftRef;
    if(!cancelDraft)return;
    cancelDraft.current=()=>{
      chooseGenRef.current++;
      actionFeedback.cancel();
    };
    return ()=>{
      cancelDraft.current=null;
    };
  });
  useLayoutEffect(()=>{
    if(reading){
      revision.current++;
      chooseGenRef.current++;
      actionFeedback.cancel();
      previewingUidsRef.current.clear();
      downloadingSetRef.current.clear();
      lease.current?.();
      lease.current=undefined;
    }
  },[reading,actionFeedback]);
  useLayoutEffect(()=>{
    const input=uploader.inputRef.current;
    if(!input)return;
    input.addEventListener("cancel",uploader.cancelChoose);
    return ()=>input.removeEventListener("cancel",uploader.cancelChoose);
  },[uploader.inputRef,uploader.cancelChoose]);
  const [dragOver,setDragOver]=useState(false);
  const atLimit=!!props.maxFiles && props.maxFiles>0 && uploader.fileList.length>=props.maxFiles;
  const showTrigger=props.showUploadButton!==false && !atLimit;
  const canDrop=showTrigger && !!props.draggable && !blocked;
  const custom=!!props.renderTrigger;
  useLayoutEffect(()=>{setDragOver(false);},[canDrop,custom]);
  const triggerEvents=useUploadTrigger(custom && props.initialTriggerInteractive);
  const elevation=elevationClass(props.elevation ?? false);
  const rippleRef=useRippleRef({disabled:blocked || triggerEvents.hasInteractive || props.ripple===false});
  const setTrigger=triggerEvents.setRoot;
  const triggerRef=useCallback((el:HTMLDivElement | null)=>{
    rippleRef(el);
    setTrigger(custom ? el : null);
  },[rippleRef,setTrigger,custom]);
  const chooseFile=()=>triggerEvents.once(uploader.chooseFile)();
  useImperativeHandle(ref,()=>({
    preview:uploader.preview,closePreview,chooseFile,replace:uploader.replace,submit:uploader.submit,retry:uploader.retry,
    abort:uploader.abort,remove:uploader.remove,reset:()=>{
      if(!blocked){
        chooseGenRef.current++;
        actionFeedback.cancel();
        previewingUidsRef.current.clear();
        resolvedPreviewsRef.current.clear();
        previewSourcesRef.current.clear();
        handedToPreviewGroupRef.current.clear();
        clearFailedThumbs();
      }
      uploader.reset();
    },clearSuccess:uploader.clearSuccess,
    clearError:uploader.clearError,getFiles:status=>reading?uploader.getFiles(status).map(file=>({...file})):uploader.getFiles(status),
  }));
  const description=describe(mergeDescription(props["aria-describedby"]));
  const aria=Object.fromEntries(Object.entries(props).filter(([name])=>name.startsWith("aria-")));
  if(reading) {
    const value=props.value!==undefined ? props.value : uploader.fileList;
    const isEmpty=!value?.length || (props.emptyValues ?? settings.emptyValues)?.includes(value);
    const names=value?.map(file=>file.name ?? "").filter(Boolean).join(", ");
    const text=isEmpty || !names ? props.emptyText ?? settings.emptyText ?? "-" : names;
    return <div {...aria} id={controlId} role="group" className={fieldReadClass(undefined, settings.size, config, props.className)}
      style={props.style} aria-labelledby={props["aria-labelledby"] ?? (props["aria-label"]?undefined:settings.labelId)}
      aria-describedby={description}>{props.renderRead ? props.renderRead({value,text}) : text}</div>;
  }
  async function choose(action:()=>Promise<void>,event:Event,ownKey=false){
    const sessionCanInteract=props.canInteract;
    if(blocked || sessionCanInteract?.() === false || triggerEvents.isClaimed(event) || (!ownKey && event.defaultPrevented))return;
    const invoke=triggerEvents.once(action,event);
    const gen=chooseGenRef.current;
    try {
      if(props.beforeChoose){
        const allowed=await actionFeedback.track(()=>props.beforeChoose!(event));
        if(allowed===false || !liveRef.current || chooseGenRef.current!==gen || sessionCanInteract?.() === false)return;
      }
      await invoke();
    }
    catch { /* A rejected chooser leaves the file list intact. */ }
  }
  const trigger=showTrigger && <div ref={triggerRef}
    role={triggerEvents.hasInteractive?(description?"group":undefined):"button"}
    tabIndex={!triggerEvents.hasInteractive && !blocked?0:undefined}
    aria-disabled={blocked}
    onClickCapture={event=>triggerEvents.capture(event.nativeEvent)}
    onKeyDown={event=>{
      if(triggerEvents.hasInteractive || blocked || props.canInteract?.() === false || event.defaultPrevented || event.target!==event.currentTarget)return;
      if(event.key==="Enter" || event.key===" "){event.preventDefault();void choose(uploader.chooseFile,event.nativeEvent,true);}
    }} aria-describedby={description}
    className={["c-upload__trigger",elevation,props.draggable && "c-upload__trigger--draggable",dragOver && "c-upload__trigger--dragover"].filter(Boolean).join(" ")}
    onClick={event=>{
      if (eventOriginatesWithin(event)) void choose(uploader.chooseFile,event.nativeEvent);
    }}
    onDragOver={event=>{
      if (!canDrop || props.canInteract?.() === false || !event.nativeEvent.composedPath().includes(event.currentTarget)) return;
      const handled = event.defaultPrevented;
      if (!handled) event.preventDefault();
      setDragOver(!handled);
    }}
    onDragLeave={event=>{
      if (!event.nativeEvent.composedPath().includes(event.currentTarget)) return;
      const ownerWindow = event.currentTarget.ownerDocument.defaultView;
      if (ownerWindow && event.relatedTarget instanceof ownerWindow.Node && event.currentTarget.contains(event.relatedTarget)) return;
      setDragOver(false);
    }}
    onDrop={event=>{
      if (!event.nativeEvent.composedPath().includes(event.currentTarget)) return;
      setDragOver(false);
      if (canDrop && !event.defaultPrevented) uploader.handleDrop(event);
    }}>{props.renderTrigger?props.renderTrigger({chooseFile,dragOver,disabled:blocked,describedBy:description}):
      <>{props.listType==="picture-card" && !props.draggable
        ? <IconPlus className="c-upload__trigger-icon"/>
        : <IconUpload className="c-upload__trigger-icon"/>}<span className="c-upload__trigger-text">{props.draggable
        ? (dragOver ? t("upload.dragHover") : <>{t("upload.drag")} {t("upload.click")}</>)
        : t("upload.buttonText")}</span></>}</div>;
  const list=props.showFileList!==false && <div className="c-upload__list">{uploader.fileList.map((file,index)=>{
    const picture=!!props.listType && props.listType!=="text";
    const videoItem=isVideo(file);
    const duration=videoItem?formatVideoDuration(file.duration):"";
    const resolvedThumb=resolvedThumbs[file.uid];
    const thumbSrc=videoItem ? (resolvedThumb || file.thumbnailUrl) : (resolvedThumb || file.thumbnailUrl || file.url);
    const showThumbImg=videoItem
      ? Boolean(thumbSrc)
      : (detectIsImage(file,{
          isImageProp:props.isImage,
          pictureMode:picture,
          failedThumb:failedThumbUids.has(file.uid),
          resolvedThumb,
        }) && Boolean(thumbSrc));
    const fileReady=isFileReady(file);
    const canShowPreviewBtn=props.showPreviewButton!==false && props.preview!==false &&
      Boolean(file.url || file.thumbnailUrl || resolvedThumb || (fileReady && (props.resolveUrl || props.beforePreview || props.onPreview)));
    const canShowDownloadBtn=Boolean(props.showDownloadButton) &&
      Boolean(file.url || (fileReady && (props.resolveUrl || props.beforeDownload)));
    const managedDownload=Boolean(props.resolveUrl || props.beforeDownload);
    const scope={file,index,remove:()=>uploader.remove(file),retry:()=>uploader.retry(file),
      abort:()=>uploader.abort(file),replace:()=>uploader.replace(file)};
    return <Fragment key={file.uid}>{props.renderItem?props.renderItem(scope):
      <div className={["c-upload__item","c-upload__item--"+file.status,elevation].filter(Boolean).join(" ")}>
        {picture && <button type="button" className="c-upload__thumb" disabled={disabled || props.preview===false}
          aria-label={t("upload.preview")} onClick={event=>uploader.preview(file,event.nativeEvent)}>
          {showThumbImg ? <img src={thumbSrc} alt={file.name}
            style={{objectFit:file.fit ?? props.imageFit ?? "cover"}}
            onError={()=>handleThumbError(file,thumbSrc)}/> : <span>{file.name?.slice(0,1) || "F"}</span>}
          {duration && <span className="c-upload__duration" aria-label={t("upload.duration")+" "+duration}>{duration}</span>}
        </button>}
        <div className="c-upload__meta"><span className="c-upload__name">{file.name}</span>
          <span className="c-upload__size">{formatSize(file.size)}</span>
          {!picture && duration && <span aria-label={t("upload.duration")+" "+duration}>{duration}</span>}
          {file.status==="uploading" && <progress className="c-upload__progress" max={100} value={file.percent} aria-label={file.name}/>}
          {file.status==="error" && <span role="status">{t("upload.retry")}</span>}
        </div>
        <div className="c-upload__actions">
          {canShowPreviewBtn && <button type="button" className="c-upload__action"
            disabled={disabled} aria-label={t("upload.preview")} onClick={event=>uploader.preview(file,event.nativeEvent)}><IconEye/></button>}
          {canShowDownloadBtn && (managedDownload
            ? <button type="button" className="c-upload__action"
                disabled={Boolean(disabled) || downloadingUids.has(file.uid)}
                aria-label={t("upload.download")}
                onClick={event=>handleManagedDownload(file,event.currentTarget.ownerDocument)}><IconDownload/></button>
            : <a className="c-upload__action" href={disabled?undefined:file.url}
                role={disabled?"link":undefined} tabIndex={disabled?-1:undefined} aria-disabled={disabled || undefined}
                aria-label={t("upload.download")}
                onClick={event=>{if(disabled){event.preventDefault();return;}props.onDownload?.(file,{url:file.url});}}
                download={file.name}><IconDownload/></a>)}
          {props.showCancelButton!==false && file.status==="uploading" && <button type="button" disabled={blocked} aria-label={t("upload.cancel")} className="c-upload__action" onClick={scope.abort}><IconClose/></button>}
          {props.showRetryButton!==false && (file.status==="error" || file.status==="canceled") && <button type="button" disabled={blocked} aria-label={t("upload.retry")} className="c-upload__action" onClick={scope.retry}><IconRefresh/></button>}
          {props.reupload && <button type="button" disabled={blocked} aria-label={t("upload.replace")} className="c-upload__action" onClick={e=>choose(scope.replace,e.nativeEvent)}><IconRefresh/></button>}
          {props.showRemoveButton!==false && (props.renderRemoveButton ? props.renderRemoveButton(scope) : <button type="button" disabled={blocked} aria-label={t("upload.delete")} className="c-upload__action" onClick={scope.remove}><IconClose/></button>)}
        </div>
      </div>}</Fragment>;
  })}</div>;
  const busy=uploader.guardPending || actionFeedback.pending;
  return <div {...aria} aria-invalid={props["aria-invalid"] ?? (status === "danger" ? true : undefined)} aria-busy={busy || props["aria-busy"]} role="group" aria-labelledby={props["aria-labelledby"] ?? (props["aria-label"]?undefined:settings.labelId)}
    aria-describedby={description} className={["c-upload","c-upload--"+(props.listType ?? "text"),status && "c-upload--status-"+status,disabled && "c-upload--disabled",props.className].filter(Boolean).join(" ")} style={props.style}>
    <input id={controlId} ref={uploader.inputRef} className="c-upload__input" type="file" disabled={blocked}
      aria-describedby={description} accept={props.accept} capture={props.capture || undefined} multiple={props.multiple || props.directory}
      {...(props.directory?{webkitdirectory:""}:{})} onChange={uploader.handleInputChange}/>
    <div className="c-upload__content">
      {busy && <Loading className="c-pending-feedback" aria-busy="true" size="sm"/>}
      {props.triggerPosition==="before"?<>{trigger}{list}</>:<>{list}{trigger}</>}</div>
    {media?.kind==="images" && <ImagePreviewGroup
      {...props.previewProps}
      className={[props.previewClass,props.previewProps?.className].filter(Boolean).join(" ") || undefined}
      key={media.revision}
      open
      images={media.images}
      defaultValue={media.index}
      popupContainer={props.popupContainer ?? props.previewProps?.popupContainer}
      resolveUrl={
        props.resolveUrl || props.previewProps?.resolveUrl
          ? ({src,index,action})=>{
              const targetFile=media.files[index];
              if(action==="preview" && targetFile && !isVideo(targetFile)){
                const cached=getPreviewCache(targetFile);
                if(cached && handedToPreviewGroupRef.current.get(targetFile.uid)!==cached){
                  handedToPreviewGroupRef.current.set(targetFile.uid,cached);
                  return cached;
                }
              }
              if(props.resolveUrl && targetFile){
                const res=props.resolveUrl(targetFile,{action});
                if(action==="preview" && !isVideo(targetFile)){
                  if(res && typeof (res as PromiseLike<string|undefined>).then==="function"){
                    return Promise.resolve(res).then(
                      next=>{
                        if(!liveRef.current)return next;
                        if(next){
                          setPreviewCache(targetFile,next);
                          handedToPreviewGroupRef.current.set(targetFile.uid,next);
                        }else{
                          clearPreviewCacheFor(targetFile.uid);
                        }
                        return next;
                      },
                      err=>{
                        if(liveRef.current)clearPreviewCacheFor(targetFile.uid);
                        throw err;
                      },
                    );
                  }
                  if(res){
                    setPreviewCache(targetFile,res as string);
                    handedToPreviewGroupRef.current.set(targetFile.uid,res as string);
                  }else{
                    clearPreviewCacheFor(targetFile.uid);
                  }
                }
                return res;
              }
              return props.previewProps?.resolveUrl?.({src,index,action});
            }
          : undefined
      }
      beforeDownload={
        props.beforeDownload || props.previewProps?.beforeDownload
          ? async({url,index})=>{
              const targetFile=media.files[index];
              if(props.beforeDownload && targetFile){
                const res=await props.beforeDownload(targetFile,{url});
                if(res===false)return false;
              }
              if(props.previewProps?.beforeDownload){
                return props.previewProps.beforeDownload({url,index});
              }
            }
          : undefined
      }
      onDownload={
        props.onDownload || props.previewProps?.onDownload
          ? ({url,index})=>{
              const targetFile=media.files[index];
              if(targetFile)props.onDownload?.(targetFile,{url});
              props.previewProps?.onDownload?.({url,index});
            }
          : undefined
      }
      onOpenChange={open=>{
        props.previewProps?.onOpenChange?.(open);
        if(!open)closePreview();
      }}/>}
    {media?.kind==="video" && <Drawer className={props.previewClass} open placement="bottom" header={false} footer={false} popupContainer={props.popupContainer} ariaLabel={t("upload.preview")}
      onOpenChange={open=>{if(!open)closePreview();}}>
      <video controls playsInline src={media.src} style={{width:"100%",maxHeight:"70vh"}}/>
    </Drawer>}
  </div>;
});
