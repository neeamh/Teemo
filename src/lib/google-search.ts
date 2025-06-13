import axios from "axios";
import { CourseContent } from "@/types/course";

export async function fetchResourceURL(query: string) {
  const searchResults = await axios.get(
    "https://www.googleapis.com/customsearch/v1",
    {
      params: {
        key: process.env.GOOGLE_SEARCH_API_KEY as string,
        cx: process.env.GOOGLE_SEARCH_ENGINE_ID as string,
        q: query,
      },
    },
  );

  const firstResult = searchResults.data.items?.[0];
  console.log(firstResult);

  if (!firstResult) {
    return {
      title: query,
      url: "https://www.google.com/search?q=" + encodeURIComponent(query),
    };
  }

  return {
    title: firstResult.title,
    url: firstResult.link,
  };
}

export async function enrichCourseWithRealLinks(course: CourseContent) {
  for (const courseModule of course.modules) {
    courseModule.resources = await Promise.all(
      courseModule.resources.map(async (res) => {
        try {
          const searchResult = await fetchResourceURL(res.title);
          return {
            ...res,
            url: searchResult.url,
          };
        } catch (err) {
          console.error(`Failed to fetch resource for: ${res.title}`, err);
          return {
            ...res,
            url:
              "https://www.google.com/search?q=" +
              encodeURIComponent(res.title),
          };
        }
      }),
    );
  }

  return course;
}
