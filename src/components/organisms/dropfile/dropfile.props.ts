/** Allowed file MIME types for the dropzone */
export enum FileTypeEnum {
  PDF = "application/pdf",
  XLS = "application/vnd.ms-excel",
  XLSX = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  CSV = "text/csv",
  PNG = "image/png",
  JPG = "image/jpg",
  JPEG = "image/jpeg",
  MP4 = "video/mp4",
  MOV = "video/quicktime",
  AVI = "video/x-msvideo",
  MKV = "video/x-matroska",
  VIDEO_3GPP = "video/3gpp",
  WEBM = "video/webm",
}

/** Upload lifecycle status */
export enum UploadStatus {
  PENDING = "pendiente",
  UPLOADING = "subiendo",
  UPLOADED = "subido",
  ERROR = "error",
}

export interface ITDropfileProps {
  /** Called when a file is selected or cleared. */
  onFileSelect: (file: File | null) => void;
  /** Called when the user cancels the current selection. */
  onCancel?: () => void;
  /** Called when the user confirms and submits the file. With `autoUpload`, it runs right after selection and may return a promise that drives the status. */
  onSubmit?: (file: File) => void | Promise<void>;
  /**
   * Carga en cuanto se elige el archivo, sin paso de confirmar. Usa `onSubmit` como la carga:
   * el estado pasa a cargando y luego a cargado, o a error si la promesa falla.
   * @default false
   */
  autoUpload?: boolean;
  /** List of accepted MIME types. */
  acceptedFileTypes?: FileTypeEnum[];
  /** Additional classes for the preview/content area. */
  contentClassName?: string;
  /** Additional classes for the outermost container. */
  containerClassName?: string;
  /** Whether to show the status badge (pending/uploading/uploaded/error). */
  showStatusBadge?: boolean;
  /** Externally controlled upload status. */
  uploadStatus?: UploadStatus;
  /** Callback when upload status changes. */
  onStatusChange?: (status: UploadStatus) => void;
  /** An initial preview URL to display before any file is selected. */
  initialPreviewUrl?: string | null;
  /**
   * Presentation mode. `"drop"` renders the dropzone/preview inline (default,
   * current behavior, unaffected by anything below). `"button"` renders a
   * compact trigger button instead — clicking it opens the same
   * dropzone/preview UI inside an `ITDialog`, so callers don't need to build
   * their own "open a modal" button around `ITDropfile`. Meant for repeated
   * uploads (e.g. an attachments list): ~900ms after a successful confirm,
   * the modal closes AND the selection resets, so the trigger goes back to
   * `buttonLabel` ready for the next file — same effect callers previously
   * got by remounting `ITDropfile` with a changing `key`.
   * @default "drop"
   */
  view?: "drop" | "button";
  /** Label for the trigger button when `view="button"` and no file is selected yet. @default "Cargar archivo" */
  buttonLabel?: string;
  /** Title of the modal opened when `view="button"`. Defaults to `buttonLabel`. */
  modalTitle?: string;
}
