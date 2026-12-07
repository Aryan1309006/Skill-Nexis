import { useCallback, useEffect, useRef, useState } from 'react'
import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api'
const imageApi = axios.create({ baseURL: API_BASE_URL })

function getImageUrl(image) {
  const backendOrigin = new URL(API_BASE_URL, window.location.origin).origin
  return new URL(image.url, backendOrigin).toString()
}

function getErrorMessage(error) {
  return error.response?.data?.error || error.message || 'Something went wrong.'
}

async function getImageList(signal) {
  const { data } = await imageApi.get('/uplode', { signal })
  if (!Array.isArray(data.images)) {
    throw new Error('The server returned an invalid image list.')
  }
  return data.images
}

function App() {
  const inputRef = useRef(null)
  const [images, setImages] = useState([])
  const [selectedImage, setSelectedImage] = useState(null)
  const [loading, setLoading] = useState(true)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const loadImages = useCallback(async (signal) => {
    try {
      setImages(await getImageList(signal))
    } catch (requestError) {
      if (!axios.isCancel(requestError)) {
        setError(`Could not load images: ${getErrorMessage(requestError)}`)
      }
    } finally {
      if (!signal?.aborted) setLoading(false)
    }
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    getImageList(controller.signal)
      .then(setImages)
      .catch((requestError) => {
        if (!axios.isCancel(requestError)) {
          setError(`Could not load images: ${getErrorMessage(requestError)}`)
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false)
      })
    return () => controller.abort()
  }, [])

  useEffect(() => {
    if (!selectedImage) return undefined
    return () => URL.revokeObjectURL(selectedImage.previewUrl)
  }, [selectedImage])

  const selectedFile = selectedImage?.file
  const previewUrl = selectedImage?.previewUrl

  function chooseFile(event) {
    const file = event.target.files?.[0]
    event.target.value = ''
    setError('')
    setSuccess('')

    if (!file) return
    if (!file.type.startsWith('image/')) {
      setSelectedImage(null)
      setError('Choose an image file to upload.')
      return
    }
    if (file.size > 2 * 1024 * 1024) {
      setSelectedImage(null)
      setError('The image must be 2 MB or smaller.')
      return
    }

    setSelectedImage({ file, previewUrl: URL.createObjectURL(file) })
  }

  async function uploadImage(event) {
    event.preventDefault()
    if (!selectedFile) return

    const formData = new FormData()
    formData.append('image', selectedFile)
    setUploading(true)
    setError('')
    setSuccess('')

    try {
      await imageApi.post('/uplode', formData)
      setSelectedImage(null)
      await loadImages()
      setSuccess('Your image has been uploaded.')
    } catch (uploadError) {
      setError(`Upload failed: ${getErrorMessage(uploadError)}`)
    } finally {
      setUploading(false)
    }
  }

  return (
    <main className="min-h-screen bg-[#f7f8fc] px-4 py-8 text-slate-900 sm:px-8 sm:py-12">
      <div className="mx-auto max-w-6xl">
        <header className="mb-10 flex items-center justify-between">
          <a href="/" className="flex items-center gap-3 text-inherit no-underline">
            <span className="grid size-11 place-items-center rounded-2xl bg-indigo-600 text-white shadow-lg shadow-indigo-200">
              <svg viewBox="0 0 24 24" fill="none" className="size-6" aria-hidden="true">
                <path d="M4 5.5A1.5 1.5 0 0 1 5.5 4h13A1.5 1.5 0 0 1 20 5.5v13a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18.5v-13Z" stroke="currentColor" strokeWidth="1.7" />
                <circle cx="9" cy="9" r="1.5" fill="currentColor" />
                <path d="m5 17 4-4 2.5 2.5 2-2L19 19" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span>
              <span className="block text-lg font-bold tracking-tight">Frame</span>
              <span className="block text-xs font-medium text-slate-500">IMAGE LIBRARY</span>
            </span>
          </a>
          <span className="hidden rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 sm:inline-flex">
            {images.length} {images.length === 1 ? 'image' : 'images'}
          </span>
        </header>

        <section className="mb-10 grid gap-8 overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9 lg:grid-cols-[1fr_0.85fr] lg:items-center lg:p-12">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-indigo-600">
              Your visual space
            </p>
            <h1 className="max-w-xl text-4xl font-bold leading-tight tracking-tight text-slate-950 sm:text-5xl">
              Keep your favorite images in one place.
            </h1>
            <p className="mt-4 max-w-lg text-base leading-7 text-slate-600">
              Upload an image and it will appear in your library, ready to view whenever you need it.
            </p>
          </div>

          <form
            onSubmit={uploadImage}
            className="rounded-2xl border border-dashed border-indigo-200 bg-indigo-50/60 p-5 sm:p-6"
          >
            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              onChange={chooseFile}
              className="sr-only"
              aria-label="Choose an image"
            />
            {previewUrl ? (
              <div className="mb-4 flex items-center gap-4 rounded-xl bg-white p-3">
                <img
                  src={previewUrl}
                  alt="Selected image preview"
                  className="size-16 rounded-lg object-cover"
                />
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-slate-800">{selectedFile.name}</p>
                  <p className="mt-1 text-xs text-slate-500">
                    {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedImage(null)}
                  className="ml-auto rounded-lg px-2 py-1 text-sm font-semibold text-slate-500 hover:bg-slate-100 hover:text-slate-800"
                  aria-label="Remove selected image"
                >
                  Remove
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                className="mb-4 flex min-h-36 w-full flex-col items-center justify-center rounded-xl bg-white px-4 text-center transition hover:bg-indigo-50"
              >
                <span className="mb-3 grid size-11 place-items-center rounded-full bg-indigo-100 text-indigo-700">
                  <svg viewBox="0 0 24 24" fill="none" className="size-5" aria-hidden="true">
                    <path d="M12 16V4m0 0L7.5 8.5M12 4l4.5 4.5M5 14v4.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span className="text-sm font-semibold text-slate-800">Choose an image to upload</span>
                <span className="mt-1 text-xs text-slate-500">JPG, PNG, GIF or WEBP · Up to 2 MB</span>
              </button>
            )}
            <div className="flex flex-col gap-3 sm:flex-row">
              {selectedFile && (
                <button
                  type="button"
                  onClick={() => inputRef.current?.click()}
                  className="min-h-11 flex-1 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                  Choose another
                </button>
              )}
              <button
                type="submit"
                disabled={!selectedFile || uploading}
                className="min-h-11 flex-1 rounded-xl bg-indigo-600 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-indigo-300"
              >
                {uploading ? 'Uploading…' : 'Upload image'}
              </button>
            </div>
          </form>

          {(error || success) && (
            <p
              role={error ? 'alert' : 'status'}
              className={`lg:col-span-2 rounded-xl px-4 py-3 text-sm ${
                error
                  ? 'bg-rose-50 text-rose-700'
                  : 'bg-emerald-50 text-emerald-700'
              }`}
            >
              {error || success}
            </p>
          )}
        </section>

        <section aria-labelledby="gallery-heading">
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-indigo-600">COLLECTION</p>
              <h2 id="gallery-heading" className="mt-1 text-2xl font-bold tracking-tight text-slate-950">
                Your images
              </h2>
            </div>
            <button
              type="button"
              onClick={() => {
                setLoading(true)
                setError('')
                loadImages()
              }}
              disabled={loading}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
            >
              {loading ? 'Refreshing…' : 'Refresh'}
            </button>
          </div>

          {loading && images.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
              Loading your images…
            </div>
          ) : images.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
              <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-slate-100 text-slate-500">
                <svg viewBox="0 0 24 24" fill="none" className="size-7" aria-hidden="true">
                  <rect x="3.5" y="4.5" width="17" height="15" rx="2" stroke="currentColor" strokeWidth="1.6" />
                  <circle cx="9" cy="10" r="1.5" stroke="currentColor" strokeWidth="1.6" />
                  <path d="m5 17 4-4 3 3 2-2 5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">Your gallery is ready</h3>
              <p className="mt-1 text-sm text-slate-500">Upload your first image to see it here.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {images.map((image) => (
                <figure
                  key={image.filename}
                  className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <a
                    href={getImageUrl(image)}
                    target="_blank"
                    rel="noreferrer"
                    className="block aspect-square overflow-hidden bg-slate-100"
                    aria-label={`Open ${image.filename}`}
                  >
                    <img
                      src={getImageUrl(image)}
                      alt={image.filename}
                      loading="lazy"
                      className="size-full object-cover transition duration-300 group-hover:scale-105"
                    />
                  </a>
                  <figcaption className="truncate px-3 py-3 text-xs font-medium text-slate-600" title={image.filename}>
                    {image.filename}
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
        </section>
        <footer className="mt-12 border-t border-slate-200 py-6 text-center text-xs text-slate-400">
          Your image library, all in one place.
        </footer>
      </div>
    </main>
  )
}

export default App
