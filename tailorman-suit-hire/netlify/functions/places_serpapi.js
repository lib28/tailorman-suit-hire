// netlify/functions/places_serpapi.js
exports.handler = async (event) => {
  try {
    const rawUrl = event.rawUrl || `http://localhost${event.rawQuery ? "?" + event.rawQuery : ""}`;
    const url = new URL(rawUrl);

    const name = url.searchParams.get("name") || "Suit Hire Somerset Square Cape Town";
    const max = Math.min(parseInt(url.searchParams.get("max") || "6", 10), 10);

    const key = process.env.SERPAPI_KEY;
    if (!key) return json(500, { error: "Missing SERPAPI_KEY" });

    const sres = await fetch(`https://serpapi.com/search.json?engine=google_maps&q=${encodeURIComponent(name)}&api_key=${key}`);
    const sjson = await sres.json();
    const dataId = sjson?.place_results?.data_id || sjson?.local_results?.[0]?.data_id;
    if (!dataId) return json(404, { error: "Could not resolve data_id", body: sjson });

    const rres = await fetch(`https://serpapi.com/search.json?engine=google_maps_reviews&data_id=${encodeURIComponent(dataId)}&api_key=${key}`);
    const rjson = await rres.json();

    const reviews = (rjson?.reviews || []).slice(0, max).map((r) => ({
      author_name: r.user?.name || r.author_name || "Google user",
      rating: r.rating,
      text: r.text || r.snippet || "",
      relative_time_description: r.relative_time_description || r.published_at || "",
      profile_photo_url: r.user?.thumbnail || r.profile_photo_url || "",
      time: r.time || null,
    }));

    return json(200, {
      name: rjson?.place_info?.title || name,
      rating: rjson?.place_info?.rating ?? null,
      user_ratings_total: rjson?.place_info?.user_ratings_total ?? null,
      reviews,
    }, {
      "Cache-Control": "public, s-maxage=86400, max-age=300",
      "Access-Control-Allow-Origin": "*",
    });
  } catch (e) {
    return json(500, { error: "Server error", message: String(e?.message || e) });
  }
};

function json(status, body, headers = {}) {
  return { statusCode: status, headers: { "Content-Type": "application/json; charset=utf-8", ...headers }, body: JSON.stringify(body) };
}
