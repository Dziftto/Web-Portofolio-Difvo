import { GlobeIcon, MapPinIcon, MarsIcon, VenusIcon } from "lucide-react";
import React from "react";

import { USER } from "@/features/profile/data/user";
import { urlToName } from "@/utils/url";

import { Panel, PanelContent } from "../panel";
import { CurrentLocalTimeItem } from "./current-local-time-item";
import { EmailItem } from "./email-item";
import {
  IntroItem,
  IntroItemContent,
  IntroItemIcon,
  IntroItemLink,
} from "./intro-item";
import { JobItem } from "./job-item";

export function Overview() {
  return (
    <Panel>
      <h2 className="sr-only">Overview</h2>

      <PanelContent className="space-y-2.5">
        {USER.jobs[0] && (
          <JobItem
            title={USER.jobs[0].title}
            company={USER.jobs[0].company}
            website={USER.jobs[0].website}
          />
        )}

        <div className="grid gap-x-12 gap-y-2.5 sm:grid-cols-2">
          {USER.jobs[1] && (
            <JobItem
              title={USER.jobs[1].title}
              company={USER.jobs[1].company}
              website={USER.jobs[1].website}
            />
          )}

          {USER.pronouns && (
            <IntroItem>
              <IntroItemIcon>
                {USER.gender === "male" ? <MarsIcon /> : <VenusIcon />}
              </IntroItemIcon>
              <IntroItemContent aria-label={`Pronouns: ${USER.pronouns}`}>
                {USER.pronouns}
              </IntroItemContent>
            </IntroItem>
          )}

          <IntroItem>
            <IntroItemIcon>
              <MapPinIcon />
            </IntroItemIcon>
            <IntroItemContent>
              <IntroItemLink
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(USER.address)}`}
                aria-label={`Location: ${USER.address}`}
              >
                {USER.address}
              </IntroItemLink>
            </IntroItemContent>
          </IntroItem>

          <CurrentLocalTimeItem timeZone={USER.timeZone} />

          <EmailItem email={USER.email} />

          {USER.website && (
            <IntroItem>
              <IntroItemIcon>
                <GlobeIcon />
              </IntroItemIcon>
              <IntroItemContent>
                <IntroItemLink
                  href={USER.website}
                  aria-label={`Personal website: ${urlToName(USER.website)}`}
                >
                  {urlToName(USER.website)}
                </IntroItemLink>
              </IntroItemContent>
            </IntroItem>
          )}
        </div>
      </PanelContent>
    </Panel>
  );
}
