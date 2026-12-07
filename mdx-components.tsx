import type { MDXComponents } from "mdx/types";

const components = {
  h1: (props) => <h1 className="mb-1 text-2xl font-bold" {...props} />,
  p: (props) => <p className="my-5" {...props} />,
  a: (props) => (
    <a
      className="border-b border-gray-300 text-gray-600 transition-[border-color] hover:border-gray-600 dark:border-stone-600 dark:text-white dark:hover:border-white"
      {...props}
    />
  ),
} satisfies MDXComponents;

export function useMDXComponents(): MDXComponents {
  return components;
}
