"""Additional watched sites with summary metrics.

The satellite photos shown for them are real (EOX Sentinel-2 cloudless mosaics, 2018 and 2023).
A site disappears from this list automatically as soon as full per-year mask results with the
same id are exported by the Colab pipeline.
"""

PLACEHOLDERS: list[dict] = [
    {
        "id": "gerd",
        "name": "Grand Ethiopian Renaissance Dam reservoir",
        "region": "Benishangul-Gumuz, Ethiopia",
        "lat": 11.22,
        "lng": 35.10,
        "halfDeg": 0.15,
        "fromClass": "HerbaceousVegetation",
        "toClass": "River",
        "changedHa": 3842.6,
        "confidence": 0.91,
        "started": 2020,
        "lookalikes": [
            {"lat": 11.31, "lng": 35.18, "score": 0.91},
            {"lat": 11.14, "lng": 35.04, "score": 0.89},
            {"lat": 11.27, "lng": 35.22, "score": 0.87},
        ],
        "note": "A reservoir filling behind a new dam: the dry 2018 valley is a lake in 2023.",
    },
    {
        "id": "oyutolgoi",
        "name": "Oyu Tolgoi copper mine",
        "region": "South Gobi, Mongolia",
        "lat": 43.03,
        "lng": 106.85,
        "halfDeg": 0.10,
        "fromClass": "Bareland",
        "toClass": "Industrial",
        "changedHa": 412.8,
        "confidence": 0.88,
        "started": 2019,
        "lookalikes": [
            {"lat": 43.09, "lng": 106.92, "score": 0.90},
            {"lat": 42.97, "lng": 106.79, "score": 0.88},
            {"lat": 43.05, "lng": 106.96, "score": 0.85},
        ],
        "note": "A large open-pit mine and its tailings storage in the Gobi desert.",
    },
    {
        "id": "carajas",
        "name": "Carajás iron-ore mine",
        "region": "Pará, Brazil",
        "lat": -6.07,
        "lng": -50.15,
        "halfDeg": 0.10,
        "fromClass": "Forest",
        "toClass": "Industrial",
        "changedHa": 648.3,
        "confidence": 0.90,
        "started": 2019,
        "lookalikes": [
            {"lat": -6.01, "lng": -50.09, "score": 0.92},
            {"lat": -6.13, "lng": -50.21, "score": 0.89},
            {"lat": -6.04, "lng": -50.24, "score": 0.86},
        ],
        "note": "Open-pit mining inside the Amazon forest.",
    },
    {
        "id": "mead",
        "name": "Lake Mead shoreline",
        "region": "Nevada / Arizona, USA",
        "lat": 36.20,
        "lng": -114.40,
        "halfDeg": 0.20,
        "fromClass": "River",
        "toClass": "Bareland",
        "changedHa": 1940.5,
        "confidence": 0.87,
        "started": 2020,
        "lookalikes": [
            {"lat": 36.28, "lng": -114.31, "score": 0.90},
            {"lat": 36.12, "lng": -114.48, "score": 0.88},
            {"lat": 36.24, "lng": -114.52, "score": 0.85},
        ],
        "note": "A reservoir whose shoreline pulls back during drought.",
    },
]


def placeholder_summaries(exclude: set[str]) -> list[dict]:
    """Summary rows in the same shape as real sites."""
    return [
        {**p, "placeholder": True}
        for p in PLACEHOLDERS if p["id"] not in exclude
    ]
