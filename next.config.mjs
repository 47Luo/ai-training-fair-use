import mdx from "@next/mdx";
export default mdx()({
  output: "export",
  trailingSlash: true,
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
  images: { unoptimized: true },
  devIndicators: false,
});
