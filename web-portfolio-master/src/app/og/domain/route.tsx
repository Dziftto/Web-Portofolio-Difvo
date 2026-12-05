import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const domain = searchParams.get("domain");
  const isForSale = searchParams.get("sale") === "true";

  const magistralMedium = await readFile(
    join(process.cwd(), "src/assets/fonts/Magistral-Medium.ttf")
  );

  const robotoMedium = await readFile(
    join(process.cwd(), "src/assets/fonts/Roboto-Medium.ttf")
  );

  return new ImageResponse(
    (
      <div tw="flex text-black bg-white w-full h-full p-16">
        <div tw="flex-1 flex flex-col justify-center border-l border-r border-zinc-200">
          <div tw="flex justify-center border-t border-b border-zinc-200">
            <h1
              tw="mt-8 mb-4 ml-8 mr-8 font-medium"
              style={{
                fontFamily: "Magistral",
                fontSize: 88,
              }}
            >
              {domain}
            </h1>
          </div>

          <div tw="flex justify-center border-b border-zinc-200">
            <p
              tw="mt-0 mb-0 pt-4 pb-4 pl-8 pr-8 font-medium"
              style={{
                fontFamily: "Roboto",
                fontSize: 32,
                color: isForSale ? "#22c55e" : "#71717a",
              }}
            >
              {isForSale
                ? "The domain name is for sale"
                : "The website will be launched soon"}
            </p>
          </div>
        </div>

        <div tw="absolute flex inset-y-0 w-px bg-zinc-200 left-16" />
        <div tw="absolute flex inset-y-0 w-px bg-zinc-200 right-16" />
        <div tw="absolute flex inset-x-0 h-px bg-zinc-200 top-16" />
        <div tw="absolute flex inset-x-0 h-px bg-zinc-200 bottom-16" />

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
              fill="#18181b"
            />
            <path
              d="M1862.126,968.709l0,421.833l-90.167,0l0,421.875l-1.458,0c0.5,0.458 0.958,0.958 1.458,1.458l0,263.417l-156.958,156.954c-93.375,93.379 -181.542,181.546 -264.875,264.879l0,-1108.583l-1.5,0l-421.833,-421.833l935.333,0Z"
              fill="#18181b"
            />
            <path
              d="M3428.752,1390.542c-27.25,27.25 -54.167,54.167 -80.754,80.75l-1485.871,0l0,515.875c-30.542,30.5 -60.583,60.542 -90.167,90.125l0,-686.75l1656.792,0Z"
              fill="#18181b"
            />
            <path
              d="M3155.623,1739.542l-1417.583,1417.583c-45.917,45.917 -81.204,81.208 -108.288,108.292l-672.462,0c0,0 1103.833,-1103.833 1525.875,-1525.875l672.458,0Z"
              fill="#18181b"
            />
            <path
              d="M3330.335,2730.709c-165.958,165.917 -306.837,306.792 -426.417,426.417l-815.583,0c123.375,-123.379 264.625,-264.625 426.417,-426.417l815.583,0Z"
              fill="#18181b"
            />
          </svg>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        {
          name: "Magistral",
          data: magistralMedium,
          weight: 500,
        },
        {
          name: "Roboto",
          data: robotoMedium,
          weight: 500,
        },
      ],
    }
  );
}
