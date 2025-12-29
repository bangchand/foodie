const base_url = process.env.NEXT_PUBLIC_API_BASE_URL

export async function GET<T>(url: string): Promise<T> {
  const res = await fetch(`${base_url}${url}`, {
    // cache: "force-cache",
    cache: "no-store",
  })

  if (!res.ok) {
    throw new Error(`Failed to fetch ${url}`)
  }

  return res.json()
}
