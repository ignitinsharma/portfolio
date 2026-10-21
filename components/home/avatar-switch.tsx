"use client"

import Image from "next/image"

import { profile } from "@/lib/content/profile"

export function AvatarSwitch() {
  return (
    <div className="flex w-fit flex-col items-center gap-2">
      <div className="border-border w-fit rounded-[8px] border p-[2.7px] dark:border-neutral-700">
        <div className="border-border relative box-border size-14 overflow-hidden rounded-[7px] border bg-neutral-200 p-0.5 select-none sm:size-20 md:size-21 dark:bg-neutral-800 group">
          {/* Avatar image - shown by default */}
          <Image
            src="/images/avtar.png"
            alt={`${profile.name} - avatar`}
            width={120}
            height={120}
            priority
            className="absolute inset-0 box-border size-full rounded-[5px] object-cover opacity-100 group-hover:opacity-0 transition-opacity duration-500 ease-in-out"
          />
          {/* Profile photo - shown on hover */}
          <Image
            src={profile.avatarPhoto}
            alt={`${profile.name} - photo`}
            width={120}
            height={120}
            priority
            className="box-border size-full rounded-[5px] object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out"
          />
        </div>
      </div>
    </div>
  )
}

export default AvatarSwitch
