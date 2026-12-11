export default function TagIcons() {
  return (
    <CSpace wrap>
      <CTag color="gray" icon={<CIconGithub />}>
        Github
      </CTag>
      <CTag color="orangered" icon={<CIconGitlab />}>
        Gitlab
      </CTag>
      <CTag color="blue" icon={<CIconTwitter />}>
        Twitter
      </CTag>
      <CTag color="brand" icon={<CIconFacebook />}>
        Facebook
      </CTag>
    </CSpace>
  );
}
