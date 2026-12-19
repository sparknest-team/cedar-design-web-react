import { fieldValue, withFieldValue } from "./field-path";
import { Schema, type SchemaRuleType, type ValidateMessagesType } from "b-validate";
export interface FormFieldRule<FieldValue = any> {
  /**
   * @zh 校验的值的类型，默认为 `'string'`
   * @en The type of the value to be checked, the default is `'string'`
   */
  type?: 'string' | 'number' | 'boolean' | 'array' | 'object' | 'email' | 'url' | 'ip'
  /**
   * @zh 是否必填
   * @en Is it required
   */
  required?: boolean
  /**
   * @zh 校验失败时展示的信息
   * @en Information displayed when verification fails
   */
  message?: string
  /**
   * @zh 校验长度（string, array）
   * @en Check length (string, array)
   */
  length?: number
  /**
   * @zh 最大长度（string）
   * @en Maximum length (string)
   */
  maxLength?: number
  /**
   * @zh 最小长度（string）
   * @en Minimum length (string)
   */
  minLength?: number
  /**
   * @zh 匹配校验（string）
   * @en Match check (string)
   */
  match?: RegExp
  /**
   * @zh 大写（string）
   * @en Uppercase (string)
   */
  uppercase?: boolean
  /**
   * @zh 小写（string）
   * @en Lowercase (string)
   */
  lowercase?: boolean
  /**
   * @zh 最小值（number）
   * @en Minimum (number)
   */
  min?: number
  /**
   * @zh 最大值（number）
   * @en Maximum (number)
   */
  max?: number
  /**
   * @zh 校验数值（number）
   * @en Check value (number)
   */
  equal?: number
  /**
   * @zh 正数（number）
   * @en Positive number (number)
   */
  positive?: boolean
  /**
   * @zh 负数（number）
   * @en Negative number (number)
   */
  negative?: boolean
  /**
   * @zh 是否为 `true`（boolean）
   * @en Whether it is `true` (boolean)
   */
  true?: boolean
  /**
   * @zh 是否为 `false`（boolean）
   * @en Whether it is `false` (boolean)
   */
  false?: boolean
  /**
   * @zh 数组中是否包含给定值（array）
   * @en Does the array contain the given value (array)
   */
  includes?: any[]
  /**
   * @zh 数组元素是否相等（array）
   * @en Are array elements equal (array)
   */
  deepEqual?: any
  /**
   * @zh 是否为空（object）
   * @en Is it empty (object)
   */
  empty?: boolean
  /**
   * @zh 对象是否包含给定属性（object）
   * @en Does the object contain the given attribute (object)
   */
  hasKeys?: string[]
  /**
   * @zh 自定义校验规则
   * @en Custom verification rules
   * @param value
   * @param callback
   */
  validator?: (value: FieldValue | undefined, callback: (error?: string) => void, context?: { model: Readonly<Record<string, unknown>>; field: string }) => void | Promise<void>
}

export type FormRule = FormFieldRule;
export type FormRules = Record<string, FormRule | FormRule[]>;
export interface FormValidatedError {
  field: string;
  label: string;
  value: unknown;
  message: string;
  type: string;
  isRequiredError: boolean;
}
export interface FieldValidation {
  model?: Record<string, unknown>;
  candidate?: {value: unknown};
  field: string;
  label: string;
  required?: boolean;
  emptyValues?: readonly unknown[];
  validateMessages?: ValidateMessagesType;
  rules?: FormRule | FormRule[];
}

export async function validateItem({model, candidate, field, label, required, emptyValues, rules, validateMessages}: FieldValidation): Promise<FormValidatedError | undefined> {
  const value = candidate ? candidate.value : fieldValue(model, field);
  if (candidate) model = withFieldValue(model ?? {}, field, value);
  const list = rules ? [...(Array.isArray(rules) ? rules : [rules])] : [];
  if (required && !list.some(rule => rule.required)) list.unshift({required: true});
  if (!list.length) return undefined;
  const customEmpty = emptyValues !== undefined &&
    (emptyValues.includes(value) || (Array.isArray(value) && value.length === 0));
  return new Promise((resolve, reject) => {
    const schemaRules: SchemaRuleType[] = [];
    for (const {validator, ...rule} of list) {
      if (emptyValues && rule.required) {
        schemaRules.push({validator: (_, done) => done(customEmpty ? rule.message ?? String(validateMessages?.required ?? "#{field} is required").replace("#{field}", label || field) : undefined)});
      }
      schemaRules.push({...rule, required: emptyValues ? false : rule.required,
        type: rule.type ?? (validator ? undefined : "string"),
        validator: validator ? (raw, done) => {
          try {
            const result = validator(raw, done, {field, model: model ?? {}});
            if (result) return Promise.resolve(result).catch(reject);
          } catch (error) { reject(error); }
        } : undefined});
    }
    const schema = new Schema({[field]: schemaRules}, {ignoreEmptyString: !emptyValues, validateMessages});
    schema.validate({[field]: value}, (errors?: Record<string, {message: string; type: string; requiredError?: boolean}>) => {
      const error = errors?.[field];
      resolve(error ? {field, label, value, message: error.message, type: error.type,
        isRequiredError: !!error.requiredError || (customEmpty && list.some(rule => rule.required))} : undefined);
    });
  });
}
