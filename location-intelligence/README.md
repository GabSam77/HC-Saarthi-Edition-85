# HDFC Capital Location Intelligence: report generator

This folder holds the website and the six property reports it serves.

- `index.html`: the website
- `reports/`: one PDF per property report

The site has to be hosted. If you double-click `index.html` on your computer, the browser won't let the page open the report PDFs.

For local review, run `python3 -m http.server 8000` from this folder and open `http://localhost:8000`. The map, address lookup, street imagery and web fonts also need an internet connection; the report PDFs are served from the `reports` folder.

## Put it on GitHub Pages

1. Sign in at github.com and open your repository, or create a new one with **New repository**.
2. Click **Add file → Upload files**.
3. Unzip this folder on your computer. Drag in `index.html` and the whole `reports` folder, keeping the folder name, then click **Commit changes**.
4. Open **Settings → Pages**. Under **Branch**, choose `main` and `/ (root)`, then click **Save**.
5. After a minute or two, the site's address appears at the top of that page. Open it to check.

## How it finds a report

In step 1 the user picks the property type. In step 2 they search for a property's name (for example "Rivali", "Ashok Towers" or "Najafgarh"), click on the map, or enter coordinates.

- A report is used only when the location falls within range of one of the six properties below and the property type matches.
- Anywhere else, the site shows "Report not available yet" and the user can't continue.
- Once one of the six reports is matched, the boundary in step 3 never blocks the user: Continue is always available. An unfinished or invalid outline is treated as skipped, and a proper outline is recorded with its area.

The assembled PDF keeps the cover, the contents page, the chosen sections and the data sources appendix (and, for Kalpataru, the Annexures). Page numbers are rewritten to match.

## Demo locations

Use the **Coordinates** tab in step 2 and paste the coordinates, or type the search name.

| Report | Property type | Search name | Coordinates | Matches within |
|---|---|---|---|---|
| Kalpataru Aria, Plot D11 (Varne, Karjat) | Plot or Villa | Kalpataru | 18.892134, 73.305349 | 600 m |
| Najafgarh, Sector 3 (Delhi) | Land Holding | Najafgarh | 28.667322, 76.984602 | 1.5 km |
| Nallurahalli (Whitefield, Bengaluru) | Land Holding | Nallurahalli | 12.9698, 77.7285 | 700 m |
| Peninsula Ashok Towers, D/1807 (Parel) | Ready Apartment | Ashok Towers | 18.99754, 72.83969 | 400 m |
| Rivali Park Stargaze, 1002 (Borivali East) | Under Construction Apartment | Rivali | 19.21728, 72.86407 | 400 m |
| Runwal Gardens, 3208 (Dombivli) | Under Construction Apartment | Runwal | 19.182344, 73.083735 | 400 m |

### Demo boundaries (land and plot reports only)

The apartments skip the boundary step. For the other three, click these corners on the map in order. They are rectangles worked out from the size and shape each report states, centred on the pin; the reports give no surveyed corner coordinates.

| Report | Corners (latitude, longitude) | Area |
|---|---|---|
| Kalpataru Aria D11: 15 m frontage × 25 m deep, facing east-north-east (zoom all the way in) | 18.892098, 73.305482 · 18.892228, 73.305445 · 18.892170, 73.305216 · 18.892040, 73.305253 | 375 sq m |
| Nallurahalli: about 101 m along the road (north side) × 167 m deep | 12.970551, 77.728966 · 12.970551, 77.728034 · 12.969049, 77.728034 · 12.969049, 77.728966 | about 4.17 acres |
| Najafgarh: the real holding is about 17 separate blocks, so this square is for demos only | 28.669955, 76.987603 · 28.669955, 76.981601 · 28.664689, 76.981601 · 28.664689, 76.987603 | 84.71 acres |

## Updating a report

If you change one of the Word reports, the PDF and the page numbers stored in `index.html` both need updating. Send the new Word file to Claude and ask for the site to be refreshed.
