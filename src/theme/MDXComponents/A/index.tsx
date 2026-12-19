import React, { type ReactNode } from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import MDXA from '@theme-original/MDXComponents/A';
import type { Props } from '@theme/MDXComponents/A';

export default function MarkdownLink({ href, ...props }: Props): ReactNode {
  const filesPath = useBaseUrl('/assets/files/');
  // Bundled attachments are files, not page routes. Keep their exact URLs
  // when Docusaurus appends a trailing slash to internal page links.
  const target = href?.startsWith(filesPath) ? `pathname://${href}` : href;
  return <MDXA {...props} href={target} />;
}
