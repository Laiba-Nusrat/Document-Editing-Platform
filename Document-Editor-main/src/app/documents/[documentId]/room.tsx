"use client";

import { ReactNode } from "react";
import {
  LiveblocksProvider,
  RoomProvider,
  ClientSideSuspense,
} from "@liveblocks/react/suspense";
import { useParams } from "next/navigation";

export function Room({ children }: { children: ReactNode }) {
  const params = useParams();
  return (
    <LiveblocksProvider publicApiKey={"pk_dev_folVYL2i_CcC79-Xu4TYPFN9a9YVUNhULYzhz1s0rsIEetlqxGbRKeo17QrMgm8Q"}>

      <RoomProvider 
      id={params.documentId as string} 
      initialStorage={{leftMargin: 56, rightMargin: 56}}
      >
        <ClientSideSuspense fallback={<div>Loading…</div>}>
          {children}
        </ClientSideSuspense>
      </RoomProvider>
    </LiveblocksProvider>
  );
}