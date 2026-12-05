import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const title = searchParams.get("title") || "Difvo Erza Guritno";

  const robotoCondensedMedium = await readFile(
    join(process.cwd(), "src/assets/fonts/RobotoCondensed-Medium.ttf")
  );

  return new ImageResponse(
    (
      <div tw="w-full h-full flex items-center justify-center text-white bg-black p-16">
        <div tw="absolute flex inset-y-0 w-px border border-zinc-800 left-16" />
        <div tw="absolute flex inset-y-0 w-px border border-zinc-800 right-16" />
        <div tw="absolute flex inset-x-0 h-px border border-zinc-800 top-16" />
        <div tw="absolute flex inset-x-0 h-px border border-zinc-800 bottom-16" />

        <div tw="absolute flex bottom-20 right-20">
          <svg
            width={88}
            height={68}
            viewBox="900 940 3055 2355"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M3926.457,968.709l-270.375,270.375c-51.787,51.792 -102.287,102.292 -151.454,151.458c-27.338,27.333 -54.254,54.25 -80.75,80.75l-75.879,0c26.587,-26.583 53.504,-53.5 80.754,-80.75l-1566.625,0l0,-421.833l2064.329,0Z"
              fill="#efe3cf"
            />
            <path
              d="M1862.126,968.709l0,421.833l-90.167,0l0,421.875l-1.458,0c0.5,0.458 0.958,0.958 1.458,1.458l0,263.417l-156.958,156.954c-93.375,93.379 -181.542,181.546 -264.875,264.879l0,-1108.583l-1.5,0l-421.833,-421.833l935.333,0Z"
              fill="#efe3cf"
            />
            <path
              d="M3428.752,1390.542c-27.25,27.25 -54.167,54.167 -80.754,80.75l-1485.871,0l0,515.875c-30.542,30.5 -60.583,60.542 -90.167,90.125l0,-686.75l1656.792,0Z"
              fill="#efe3cf"
            />
            <path
              d="M3155.623,1739.542l-1417.583,1417.583c-45.917,45.917 -81.204,81.208 -108.288,108.292l-672.462,0c0,0 1103.833,-1103.833 1525.875,-1525.875l672.458,0Z"
              fill="#efe3cf"
            />
            <path
              d="M3330.335,2730.709c-165.958,165.917 -306.837,306.792 -426.417,426.417l-815.583,0c123.375,-123.379 264.625,-264.625 426.417,-426.417l815.583,0Z"
              fill="#efe3cf"
            />
          </svg>
        </div>

        <h1
          tw="text-center font-medium"
          style={{
            fontFamily: "RobotoCondensed",
            fontSize: 64,
          }}
        >
          {title}
        </h1>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        {
          name: "RobotoCondensed",
          data: robotoCondensedMedium,
          weight: 500,
        },
      ],
    }
  );
}
