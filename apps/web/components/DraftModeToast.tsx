"use client";

import { useRouter } from "next/navigation";
import {
  useIsPresentationTool,
  useVisualEditingEnvironment,
} from "next-sanity/hooks";
import { useEffect, useTransition } from "react";
import { toast } from "sonner";
import { disableDraftMode } from "@/app/actions";

export default function DraftModeToast() {
  const isPresentationTool = useIsPresentationTool();
  const environment = useVisualEditingEnvironment();
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  useEffect(() => {
    // Inside the Presentation tool the Studio shows its own draft UI.
    if (isPresentationTool === false) {
      const toastId = toast("Draft Mode Enabled", {
        description:
          environment === "standalone"
            ? "Content is live, refreshing automatically"
            : "Refresh manually to see changes",
        duration: Number.POSITIVE_INFINITY,
        action: {
          label: "Disable",
          onClick: async () => {
            await disableDraftMode();
            startTransition(() => {
              router.refresh();
            });
          },
        },
      });
      return () => {
        toast.dismiss(toastId);
      };
    }
  }, [environment, router, isPresentationTool]);

  useEffect(() => {
    if (pending) {
      const toastId = toast.loading("Disabling draft mode...");
      return () => {
        toast.dismiss(toastId);
      };
    }
  }, [pending]);

  return null;
}
