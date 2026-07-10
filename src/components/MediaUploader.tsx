import { useCallback, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { ImagePlus, Loader2, UploadCloud } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { isAcceptedType, uploadMedia } from "@/services/media.service";
import { notifyError } from "@/lib/errors";
import { MEDIA_MAX_MB } from "@/utils/constants";
import type { SessionId } from "@/types/media";

interface MediaUploaderProps {
  sessionId: SessionId;
  onUploaded: () => void;
}

export function MediaUploader({ sessionId, onUploaded }: MediaUploaderProps) {
  const { t } = useTranslation();
  const [dragOver, setDragOver] = useState(false);
  const [busy, setBusy] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFiles = useCallback(
    async (fileList: FileList | null) => {
      if (!fileList || fileList.length === 0) return;
      const files = Array.from(fileList);
      const valid: File[] = [];

      for (const file of files) {
        if (!isAcceptedType(file)) {
          toast.error(t("gallery.invalidType", { name: file.name }));
          continue;
        }
        if (file.size > MEDIA_MAX_MB * 1024 * 1024) {
          toast.error(
            t("gallery.fileTooLarge", { name: file.name, size: MEDIA_MAX_MB }),
          );
          continue;
        }
        valid.push(file);
      }

      if (valid.length === 0) return;

      setBusy(true);
      const results = await Promise.allSettled(
        valid.map((file) => uploadMedia(sessionId, file)),
      );
      setBusy(false);

      const ok = results.filter((r) => r.status === "fulfilled").length;
      const rejected = results.find(
        (r): r is PromiseRejectedResult => r.status === "rejected",
      );
      if (ok > 0) {
        toast.success(t("gallery.uploadedToast", { count: ok }));
        onUploaded();
      }
      if (rejected) notifyError(rejected.reason, t, t("gallery.errorToast"));
    },
    [sessionId, onUploaded, t],
  );

  return (
    <div>
      <motion.div
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          void handleFiles(e.dataTransfer.files);
        }}
        animate={{ scale: dragOver ? 1.01 : 1 }}
        className={cn(
          "flex flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-12 text-center transition-colors",
          dragOver
            ? "border-primary bg-primary/5"
            : "border-input bg-muted/30 hover:border-primary/40",
        )}
      >
        <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-500 text-white shadow-lg shadow-primary/25">
          {busy ? (
            <Loader2 className="h-6 w-6 animate-spin" />
          ) : (
            <UploadCloud className="h-6 w-6" />
          )}
        </span>
        <p className="text-base font-medium">
          {busy ? t("gallery.uploading") : t("gallery.dropHere")}
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          {t("gallery.or")}
        </p>
        <Button
          type="button"
          variant="gradient"
          className="mt-3"
          disabled={busy}
          onClick={() => inputRef.current?.click()}
        >
          <ImagePlus className="h-4 w-4" />
          {t("gallery.browse")}
        </Button>
        <p className="mt-3 text-xs text-muted-foreground">
          {t("gallery.hint", { size: MEDIA_MAX_MB })}
        </p>
        <input
          ref={inputRef}
          type="file"
          accept="image/*,video/*"
          multiple
          hidden
          onChange={(e) => {
            void handleFiles(e.target.files);
            e.target.value = "";
          }}
        />
      </motion.div>
    </div>
  );
}
