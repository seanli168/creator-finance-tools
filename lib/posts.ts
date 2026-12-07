import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import remarkGfm from "remark-gfm";
import html from "remark-html";

const SITE_ORIGIN = "https://creatorfinancehub.com";
const SITE_HOSTS = new Set(["creatorfinancehub.com", "www.creatorfinancehub.com"]);

function normalizeSitePath(pathname: string) {
  const lowercasePath = pathname.toLowerCase();
  const isFile = /\.[^/]+$/.test(lowercasePath);
  const isWellKnown = lowercasePath.startsWith("/.well-known/");

  if (isFile || isWellKnown || lowercasePath === "/") {
    return lowercasePath;
  }

  return `${lowercasePath.replace(/\/+$/, "")}/`;
}

function canonicalizePostLinks(contentHtml: string) {
  return contentHtml.replace(/href=(["'])([^"']+)\1/gi, (match, quote: string, rawHref: string) => {
    const isRootRelative = rawHref.startsWith("/") && !rawHref.startsWith("//");
    const isSiteAbsolute = /^(?:https?:)?\/\/(?:www\.)?creatorfinancehub\.com(?:[/:?#]|$)/i.test(rawHref);

    if (!isRootRelative && !isSiteAbsolute) {
      return match;
    }

    try {
      const url = new URL(rawHref, SITE_ORIGIN);
      if (!SITE_HOSTS.has(url.hostname.toLowerCase())) {
        return match;
      }

      const pathname = normalizeSitePath(url.pathname);
      const suffix = `${url.search}${url.hash}`;
      const href = isRootRelative
        ? `${pathname}${suffix}`
        : `${SITE_ORIGIN}${pathname}${suffix}`;

      return `href=${quote}${href}${quote}`;
    } catch {
      return match;
    }
  });
}


const postsDirectory = path.join(
  process.cwd(),
  "content",
  "blog"
);



export type Post = {

  slug: string;

  title: string;

  description: string;

  date: string;

  category: string;

  tags: string[];

  contentHtml?: string;

};





/**
 * 获取全部文章
 */
export function getAllPosts(): Post[] {


  if (!fs.existsSync(postsDirectory)) {

    return [];

  }



  const fileNames = fs
    .readdirSync(postsDirectory)
    .filter(

      (fileName) =>

        fileName.endsWith(".md") &&
        !fileName.startsWith("_")

    );





  const allPosts = fileNames.map(

    (fileName) => {


      const slug =
        fileName.replace(
          /\.md$/,
          ""
        );



      const fullPath =
        path.join(
          postsDirectory,
          fileName
        );



      const fileContents =
        fs.readFileSync(
          fullPath,
          "utf8"
        );



      const matterResult =
        matter(fileContents);




      return {


        slug,



        title:
          matterResult.data.title ||
          "Untitled Article",



        description:
          matterResult.data.description ||
          "",



        date:
          matterResult.data.date ||
          new Date().toISOString(),



        category:
          matterResult.data.category ||
          "",



        tags:

          Array.isArray(
            matterResult.data.tags
          )

            ? matterResult.data.tags

            : [],


      };

    }

  );






  return allPosts.sort(

    (a, b) =>

      new Date(b.date).getTime() -

      new Date(a.date).getTime()

  );


}







/**
 * 根据 slug 获取单篇文章
 */
export async function getPostBySlug(

  slug: string

): Promise<Post | null> {



  const fullPath =
    path.join(

      postsDirectory,

      `${slug}.md`

    );





  if (!fs.existsSync(fullPath)) {

    return null;

  }






  const fileContents =

    fs.readFileSync(

      fullPath,

      "utf8"

    );





  const matterResult =

    matter(fileContents);







  const processedContent =

    await remark()

      .use(remarkGfm)

      .use(html, { sanitize: false })

      .process(

        matterResult.content

      );







  return {



    slug,




    title:

      matterResult.data.title ||

      "Untitled Article",





    description:

      matterResult.data.description ||

      "",





    date:

      matterResult.data.date ||

      new Date().toISOString(),





    category:

      matterResult.data.category ||

      "",





    tags:

      Array.isArray(

        matterResult.data.tags

      )

        ? matterResult.data.tags

        : [],





    contentHtml:

      canonicalizePostLinks(processedContent.toString()),



  };


}