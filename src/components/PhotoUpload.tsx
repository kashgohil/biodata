import { useRef, useState, useCallback } from 'react'
import Cropper from 'react-easy-crop'
import type { Area, Point } from 'react-easy-crop'
import { useBiodata } from '../context/BiodataContext'
import { getCroppedImg } from '@/utils/cropImage'
import { Button } from '@/components/ui/button'
import { Slider } from '@/components/ui/slider'
import { Label } from '@/components/ui/label'
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { ImagePlus, RotateCw, Trash2, ZoomIn } from 'lucide-react'

export default function PhotoUpload({ compact = false }: { compact?: boolean }) {
  const { photo, setPhoto } = useBiodata()
  const inputRef = useRef<HTMLInputElement>(null)

  // Editor state
  const [rawImage, setRawImage] = useState<string | null>(null)
  const [crop, setCrop] = useState<Point>({ x: 0, y: 0 })
  const [zoom, setZoom] = useState(1)
  const [rotation, setRotation] = useState(0)
  const [croppedArea, setCroppedArea] = useState<Area | null>(null)

  const onCropComplete = useCallback((_: Area, croppedAreaPixels: Area) => {
    setCroppedArea(croppedAreaPixels)
  }, [])

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = () => {
      setRawImage(reader.result as string)
      setCrop({ x: 0, y: 0 })
      setZoom(1)
      setRotation(0)
    }
    reader.readAsDataURL(file)
    // Reset so the same file can be re-selected
    e.target.value = ''
  }

  const handleApply = async () => {
    if (!rawImage || !croppedArea) return
    const cropped = await getCroppedImg(rawImage, croppedArea, rotation)
    setPhoto(cropped)
    setRawImage(null)
  }

  const handleCancel = () => {
    setRawImage(null)
  }

  return (
    <>
      <div className={compact ? 'flex flex-col items-center gap-1 shrink-0' : 'flex flex-col items-center gap-3'}>
        <div
          onClick={() => inputRef.current?.click()}
          className={`rounded-lg border-2 border-dashed border-amber-300 bg-amber-50 flex flex-col items-center justify-center cursor-pointer hover:border-amber-500 transition-colors overflow-hidden ${
            compact ? 'w-20 h-24' : 'w-36 h-44'
          }`}
        >
          {photo ? (
            <img src={photo} alt="Photo" className="w-full h-full object-cover" />
          ) : (
            <>
              <ImagePlus className={compact ? 'size-5 text-amber-400' : 'size-8 text-amber-400 mb-1'} />
              {!compact && <span className="text-xs text-amber-500 text-center px-2">Upload Photo</span>}
            </>
          )}
        </div>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          onChange={handleFile}
          className="hidden"
        />
        {photo && (
          <div className={compact ? 'flex gap-1' : 'flex gap-2'}>
            <Button
              variant="ghost"
              size={compact ? 'xs' : 'sm'}
              onClick={() => inputRef.current?.click()}
              className="text-xs text-amber-700 hover:text-amber-900"
            >
              Change
            </Button>
            <Button
              variant="ghost"
              size={compact ? 'xs' : 'sm'}
              onClick={() => setPhoto(null)}
              className="text-xs text-red-500 hover:text-red-700"
            >
              <Trash2 className="size-3" />
            </Button>
          </div>
        )}
      </div>

      <Dialog open={!!rawImage} onOpenChange={(open) => !open && handleCancel()}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Edit Photo</DialogTitle>
          </DialogHeader>

          <div className="relative w-full h-72 bg-neutral-950 rounded-md overflow-hidden">
            {rawImage && (
              <Cropper
                image={rawImage}
                crop={crop}
                zoom={zoom}
                rotation={rotation}
                aspect={3 / 4}
                onCropChange={setCrop}
                onZoomChange={setZoom}
                onRotationChange={setRotation}
                onCropComplete={onCropComplete}
              />
            )}
          </div>

          <div className="space-y-4 pt-2">
            <div className="flex items-center gap-3">
              <ZoomIn className="size-4 text-muted-foreground shrink-0" />
              <Label className="w-12 shrink-0 text-sm">Zoom</Label>
              <Slider
                value={[zoom]}
                onValueChange={([v]) => setZoom(v)}
                min={1}
                max={3}
                step={0.1}
                className="flex-1"
              />
            </div>
            <div className="flex items-center gap-3">
              <RotateCw className="size-4 text-muted-foreground shrink-0" />
              <Label className="w-12 shrink-0 text-sm">Rotate</Label>
              <Slider
                value={[rotation]}
                onValueChange={([v]) => setRotation(v)}
                min={0}
                max={360}
                step={1}
                className="flex-1"
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={handleCancel}>
              Cancel
            </Button>
            <Button onClick={handleApply} className="bg-amber-600 hover:bg-amber-700 text-white">
              Apply
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
