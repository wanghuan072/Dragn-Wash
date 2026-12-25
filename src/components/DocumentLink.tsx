import type { ComponentProps, ReactNode } from "react";

type DocumentLinkProps = Omit<ComponentProps<"a">, "href"> & {
  href: string;
  children: ReactNode;
};

export default function DocumentLink({ href, children, ...props }: DocumentLinkProps) {
  // 独立页面完整导航，使页面状态和 GA 按新文档初始化；同页锚点仍由浏览器处理。
  return <a href={href} {...props}>{children}</a>;
}
