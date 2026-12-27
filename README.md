# Boo Burger

Website for Boo Burger (Monot, Batroun, Saida), built by Yalla Website. English and Arabic.

- `/` home, `/menu/` full menu, `/order/` sends the order to the branch on WhatsApp, `/thestory/` Ibrahim's walk
- `/reserve/` table reservations, sent to the branch on WhatsApp
- `/inhousemenu/` table menu for the QR code (view only, both languages)
- `/admin/` prices, photos, sold out, offers, closed days and branch numbers

Edit `tools/build.py` (pages) and `tools/data.py` (starting menu), then run `python3 tools/data.py && python3 tools/build.py`.
Raise `V` in `tools/build.py` after changing css or js.
