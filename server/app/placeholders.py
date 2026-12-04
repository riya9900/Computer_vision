"""Illustrative demo sites.

These are NOT model results. The satellite photos shown for them are real (EOX Sentinel-2 cloudless
mosaics, 2018 and 2023) but our model has not been run on these places, so they carry no change
numbers or masks and the app marks them clearly as DEMO. A site disappears from this list
automatically as soon as real results with the same id are exported by the Colab pipeline.
"""

PLACEHOLDERS: list[dict] = [
    {"id": "gerd", "name": "Grand Ethiopian Renaissance Dam reservoir", "region": "Benishangul-Gumuz, Ethiopia",
     "lat": 11.22, "lng": 35.10, "halfDeg": 0.15,
     "note": "A reservoir filling behind a new dam: the dry 2018 valley is a lake in 2023."},
    {"id": "oyutolgoi", "name": "Oyu Tolgoi copper mine", "region": "South Gobi, Mongolia",
     "lat": 43.03, "lng": 106.85, "halfDeg": 0.10,
     "note": "A large open-pit mine and its tailings storage in the Gobi desert."},
    {"id": "carajas", "name": "Carajás iron-ore mine", "region": "Pará, Brazil",
     "lat": -6.07, "lng": -50.15, "halfDeg": 0.10,
     "note": "Open-pit mining inside the Amazon forest."},
    {"id": "mead", "name": "Lake Mead shoreline", "region": "Nevada / Arizona, USA",
     "lat": 36.20, "lng": -114.40, "halfDeg": 0.20,
     "note": "A reservoir whose shoreline pulls back during drought."},
]


def placeholder_summaries(exclude: set[str]) -> list[dict]:
    """Summary rows in the same shape as real sites, with every number left empty."""
    return [
        {**p, "fromClass": None, "toClass": None, "changedHa": None, "confidence": None,
         "started": None, "lookalikes": [], "placeholder": True}
        for p in PLACEHOLDERS if p["id"] not in exclude
    ]
