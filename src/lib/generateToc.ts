// src/lib/generateToc.ts

import * as cheerio from 'cheerio';

export type TocItem = {
  id: string;
  text: string;
};

export function generateToc(content: string) {
  const $ = cheerio.load(content, null, false);

  const toc: TocItem[] = [];

  $('h2').each((index, element) => {
    const heading = $(element);
    const id = heading.attr('id') || `heading-${index + 1}`;

    heading.attr('id', id);

    toc.push({
      id,
      text: heading.text(),
    });
  });

  return {
    html: $.html(),
    toc,
  };
}