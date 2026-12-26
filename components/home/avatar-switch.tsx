"use client"

import Image from "next/image"

import { profile } from "@/lib/content/profile"

export function AvatarSwitch() {
  return (
    <div className="flex w-fit flex-col items-center gap-2">
      <div className="border-border w-fit rounded-[8px] border p-[2.7px] dark:border-neutral-700">
        <div className="border-border relative box-border size-14 overflow-hidden rounded-[7px] border bg-neutral-200 p-0.5 select-none sm:size-20 md:size-21 dark:bg-neutral-800">
          <Image
            src={profile.avatar}
            alt={`${profile.name} - photo`}
            width={120}
            height={120}
            priority
            className="absolute inset-0 box-border size-full rounded-[5px] object-cover"
          />
        </div>
      </div>
    </div>
  )
}

export default AvatarSwitch
