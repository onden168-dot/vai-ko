"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

export type Lang = "km" | "en";
const LANG_KEY = "vaiko_lang_v1";

const en = {
  // Navigation
  "nav.home": "Home",
  "nav.shop": "Shop",
  "nav.studio": "Studio",
  "nav.logout": "Log out",
  "nav.openMenu": "Open menu",
  "nav.closeMenu": "Close menu",
  "nav.play": "Play on Roblox",
  "lang.label": "Language",

  // Item kinds and shop tabs
  "kind.rank": "Rank",
  "kind.gamepass": "Game Pass",
  "kind.ugc": "Clothing",
  "kind.bundle": "Special Package",
  "kind.other": "Item",
  "tab.all": "All",
  "tab.rank": "Ranks",
  "tab.gamepass": "Game Passes",
  "tab.ugc": "Clothing",
  "tab.bundle": "Packages",
  "tab.other": "Items",
  "badge.Popular": "Popular",
  "badge.Best value": "Best value",
  "badge.New": "New",
  "badge.Limited": "Limited",

  // Home
  "home.official": "Official {name} shop",
  "home.openShop": "Open the shop",
  "home.view": "View {name}",
  "home.stat.items": "Items",
  "home.stat.passes": "Ranks & passes",
  "home.stat.limited": "Limited",
  "home.newSoon": "New items soon",
  "home.m1": "Safe on Roblox",
  "home.m2": "Premium items",
  "home.m3": "Instant in game",
  "home.m4": "Never share your password",
  "home.featured": "Featured",
  "home.topPicks": "Top picks",
  "home.seeAll": "See all →",
  "home.emptyTitle": "The shop is getting ready",
  "home.emptyBody": "New items are coming soon. Stay tuned!",
  "feat.safe.t": "Safe on Roblox",
  "feat.safe.b": "You pay on roblox.com with your own account. We never ask for your password.",
  "feat.instant.t": "Instant in game",
  "feat.instant.b": "Ranks and passes unlock automatically the next time you join VAI KO VC.",
  "feat.premium.t": "Premium items",
  "feat.premium.b": "Hand-picked items and special packages for VAI KO VC, managed by the VAI KO team.",
  "how.title": "How to buy",
  "how.1.t": "Pick an item",
  "how.1.b": "Choose what you want from the shop.",
  "how.2.t": "Buy on Roblox",
  "how.2.b": "Tap “Buy now”, then confirm with your Robux on roblox.com.",
  "how.3.t": "Join the game",
  "how.3.b": "Rejoin VAI KO VC: your purchase is ready.",

  // Shop
  "store.eyebrow": "Shop",
  "store.title": "Ranks, passes & packages",
  "store.subtitle": "Prices are in Robux. Every purchase is completed on Roblox.",
  "store.category": "Category",
  "store.search": "Search",
  "store.searchPh": "Search VIP, speed, hoodie…",
  "store.sort": "Sort",
  "sort.featured": "Featured",
  "sort.asc": "Price: low to high",
  "sort.desc": "Price: high to low",
  "store.count1": "{n} item",
  "store.countN": "{n} items",
  "store.comingSoon": "Coming soon",
  "store.comingBody": "New items are being added. Check back soon!",
  "store.nothing": "Nothing found",
  "store.showAll": "Show everything",

  // Item page
  "item.notFound": "Item not found",
  "item.back": "Back to shop",
  "item.how.ugc": "After buying, the item is in your Roblox inventory. Equip it from the Avatar editor.",
  "item.how.bundle": "After buying, rejoin VAI KO VC. Everything in the package unlocks automatically.",
  "item.how.other": "After buying, rejoin VAI KO VC to receive it.",
  "item.how.default": "After buying, rejoin VAI KO VC. Your rank or pass activates automatically.",
  "item.payNote": "Payment happens on roblox.com. Never give anyone your password.",
  "item.more": "More like this",
  "item.breadcrumb": "Breadcrumb",

  // Buying
  "buy.soldOut": "Sold out",
  "buy.comingSoon": "Coming soon",
  "buy.now": "Buy now",
  "buy.aria": "Buy {name}",
  "buy.close": "Close",
  "buy.step1": "Open the item on Roblox",
  "buy.step2": "Tap Buy and confirm with your Robux",
  "buy.step3": "Rejoin VAI KO VC: it unlocks automatically",
  "buy.step3.ugc": "Wear it from your Avatar page",
  "buy.note": "You pay on roblox.com with your own account. Never give anyone your password.",
  "buy.continue": "Continue to Roblox ↗",
  "stock.soldOut": "Sold out",
  "stock.only": "Only {n} left",
  "stock.left": "{n} left",

  // Footer, banners, 404
  "footer.shop": "Shop",
  "footer.play": "Play the game",
  "footer.group": "Join the group",
  "footer.note1": "All purchases are completed on Roblox. We will never ask for your Roblox password.",
  "footer.note2": "Roblox and Robux are trademarks of Roblox Corporation. {name} is not affiliated with or endorsed by Roblox Corporation.",
  "draft.preview": "Preview of unpublished changes: only you can see this.",
  "draft.publish": "Publish in Studio",
  "nf.title": "Page not found",
  "nf.body": "The page you’re looking for doesn’t exist or has moved.",
  "nf.home": "Go home",
  "nf.shop": "Open the shop",
  "loading": "Loading…",

  // Studio: sign in and layout
  "auth.title": "Studio sign in",
  "auth.password": "Password",
  "auth.checking": "Checking…",
  "auth.signin": "Sign in",
  "studio.eyebrow": "Admin",
  "studio.title": "Studio",
  "studio.subtitle": "Add items, pictures, prices, stock and Roblox links, and style the shop. Changes show here first; publish to go live.",
  "studio.sections": "Admin sections",
  "studio.tab.items": "Items",
  "studio.tab.stock": "Stock",
  "studio.tab.shop": "Edit shop",
  "studio.tab.publish": "Publish",

  // Studio: items list
  "items.count": "{n} items",
  "items.needLink": " · {n} still need a Roblox link",
  "items.add": "Add item",
  "items.added": "Item added",
  "items.saved": "Item saved",
  "items.deleted": "Item deleted",
  "items.emptyTitle": "Your shop is empty",
  "items.emptyBody": "Tap “Add item” to add your first item, price, picture and stock.",
  "items.hidden": "(hidden)",
  "items.unlimited": "Unlimited",
  "items.inStock": "{n} in stock",
  "items.noLink": "No Roblox link yet: shows “Coming soon”",
  "items.confirm": "Confirm",
  "items.up": "Move {name} up",
  "items.down": "Move {name} down",
  "items.edit": "Edit {name}",
  "items.delete": "Delete {name}",

  // Studio: item form
  "form.editTitle": "Edit item",
  "form.addTitle": "Add item",
  "form.type": "Type",
  "form.price": "Price (Robux)",
  "form.picture": "Picture",
  "form.noPicture": "No picture",
  "form.loading": "Loading…",
  "form.change": "Change picture",
  "form.upload": "Upload picture",
  "form.remove": "Remove picture",
  "form.name": "Name",
  "form.namePh": "e.g. VIP Rank",
  "form.link": "Roblox link (Game Pass or item)",
  "form.linkHelp": "Leave empty to show “Coming soon”. Only roblox.com links are accepted.",
  "form.desc": "Description",
  "form.perks": "Perks (one per line)",
  "form.badge": "Badge",
  "form.noBadge": "No badge",
  "form.colour": "Colour",
  "form.limited": "Limited stock",
  "form.units": "Units left",
  "form.unlimitedHelp": "Unlimited: normal Game Passes never run out.",
  "form.show": "Show in shop",
  "form.featured": "Featured on homepage",
  "form.cancel": "Cancel",
  "form.save": "Save",
  "form.badFile": "Choose a PNG, JPG, WebP or GIF image.",
  "form.badImage": "Could not read that image.",

  // Studio: stock
  "st.limitedItems": "Limited items",
  "st.units": "Units in stock",
  "st.low": "Low stock",
  "st.soldOut": "Sold out",
  "st.restock": "Restock soon:",
  "st.refillTo": "Refill all to",
  "st.refillAmount": "Refill amount",
  "st.refillAll": "Refill all",
  "st.refilled": "Refilled {n} items to {to}.",
  "st.needOne": "Enter a number of 1 or more.",
  "st.needZero": "Enter a number of 0 or more.",
  "st.search": "Search",
  "st.filter": "Filter stock",
  "f.all": "All",
  "f.limited": "Limited",
  "f.low": "Low",
  "f.sold_out": "Sold out",
  "f.unlimited": "Unlimited",
  "st.help": "Tap “Sold 1” when someone buys, or “Add” when you get more. Changes save as a draft; press Publish to show them to everyone. Items with {n} or fewer left show “Only N left”.",
  "st.noMatch": "No items match.",
  "st.emptyTitle": "No items yet",
  "st.emptyBody": "Add an item in the Items tab first.",
  "st.inStock": "in stock",
  "st.unlimitedNote": "Unlimited: always available.",
  "st.makeLimited": "Make limited",
  "st.makeLimitedAria": "Make {name} limited",
  "st.makeUnlimitedAria": "Make {name} unlimited",
  "st.sold1": "Sold 1",
  "st.sold1Aria": "Sold one {name}",
  "st.addNAria": "Add {n} {name}",
  "st.amount": "Amount",
  "st.amountAria": "Amount for {name}",
  "st.add": "Add",
  "st.addAria": "Add amount to {name}",
  "st.set": "Set",
  "st.setAria": "Set stock of {name}",
  "st.nowLimited": "Now limited",
  "st.setTo": "Set to {n}",
  "st.soldNote": "−1 sold",
  "st.unlimited": "Unlimited",

  // Studio: shop settings
  "ss.text": "Shop text",
  "ss.shopName": "Shop name",
  "ss.tagline": "Tagline (under the logo)",
  "ss.heroTitle": "Homepage title",
  "ss.heroTitleKm": "Homepage title (Khmer)",
  "ss.heroHighlight": "Highlighted word (gradient)",
  "ss.heroSubtitle": "Homepage subtitle",
  "ss.heroSubtitleKm": "Homepage subtitle (Khmer)",
  "ss.announcement": "Announcement bar",
  "ss.announcementKm": "Announcement bar (Khmer)",
  "ss.gameUrl": "Game link (roblox.com/games/…)",
  "ss.groupUrl": "Group link (roblox.com/communities/…)",
  "ss.supportText": "Footer support text",
  "ss.supportTextKm": "Footer support text (Khmer)",
  "ss.footerText": "Footer copyright line",
  "ss.showAnn": "Show the announcement bar",
  "ss.theme": "Colour theme",
  "ss.preview": "Preview",
  "ss.save": "Save changes",
  "ss.allSaved": "All changes saved",
  "ss.restore": "Restore default text",
  "ss.saved": "Saved to your preview. Publish to make it live.",

  // Studio: publish
  "pub.title": "Publish your changes",
  "pub.hasDraft": "You have unpublished changes. Visitors still see the old shop until you publish.",
  "pub.noDraft": "No unpublished changes: visitors see exactly what you see.",
  "pub.step1": "Tap “Copy shop data”.",
  "pub.step2": "Send it to Claude (“publish this”), or paste it over DEFAULT_SHOP in src/lib/shop-data.ts on GitHub.",
  "pub.step3": "The site rebuilds and goes live in about a minute.",
  "pub.copy": "Copy shop data",
  "pub.copied": "Copied! Send it to Claude, or paste it into shop-data.ts on GitHub.",
  "pub.blocked": "Copy was blocked: select the text below and copy it manually.",
  "pub.json": "Shop data JSON",
  "pub.loadTitle": "Load shop data",
  "pub.loadBody": "Paste shop data to continue editing it here.",
  "pub.paste": "Paste shop data",
  "pub.load": "Load into preview",
  "pub.loaded": "Loaded into your preview.",
  "pub.discard": "Discard unpublished changes",
  "pub.yesDiscard": "Yes, discard",
  "pub.cancel": "Cancel",
} as const;

export type TKey = keyof typeof en;

const km: Record<TKey, string> = {
  "nav.home": "ទំព័រដើម",
  "nav.shop": "ហាង",
  "nav.studio": "Studio",
  "nav.logout": "ចាកចេញ",
  "nav.openMenu": "បើកម៉ឺនុយ",
  "nav.closeMenu": "បិទម៉ឺនុយ",
  "nav.play": "លេងនៅលើ Roblox",
  "lang.label": "ភាសា",

  "kind.rank": "ឋានៈ (Rank)",
  "kind.gamepass": "Game Pass",
  "kind.ugc": "សម្លៀកបំពាក់",
  "kind.bundle": "កញ្ចប់ពិសេស",
  "kind.other": "ទំនិញ",
  "tab.all": "ទាំងអស់",
  "tab.rank": "ឋានៈ",
  "tab.gamepass": "Game Pass",
  "tab.ugc": "សម្លៀកបំពាក់",
  "tab.bundle": "កញ្ចប់ពិសេស",
  "tab.other": "ទំនិញ",
  "badge.Popular": "ពេញនិយម",
  "badge.Best value": "តម្លៃល្អបំផុត",
  "badge.New": "ថ្មី",
  "badge.Limited": "មានកំណត់",

  "home.official": "ហាងផ្លូវការ {name}",
  "home.openShop": "ចូលហាង",
  "home.view": "មើល {name}",
  "home.stat.items": "ទំនិញ",
  "home.stat.passes": "ឋានៈ និង Pass",
  "home.stat.limited": "មានកំណត់",
  "home.newSoon": "ទំនិញថ្មីឆាប់ៗនេះ",
  "home.m1": "សុវត្ថិភាពលើ Roblox",
  "home.m2": "ទំនិញពិសេស",
  "home.m3": "ទទួលបានភ្លាមៗក្នុងហ្គេម",
  "home.m4": "កុំប្រាប់ពាក្យសម្ងាត់ដល់នរណា",
  "home.featured": "ពិសេស",
  "home.topPicks": "ទំនិញលេចធ្លោ",
  "home.seeAll": "មើលទាំងអស់ →",
  "home.emptyTitle": "ហាងកំពុងរៀបចំ",
  "home.emptyBody": "ទំនិញថ្មីៗនឹងមកដល់ឆាប់ៗនេះ។ សូមរង់ចាំ!",
  "feat.safe.t": "សុវត្ថិភាពលើ Roblox",
  "feat.safe.b": "អ្នកបង់នៅលើ roblox.com ដោយគណនីផ្ទាល់ខ្លួន។ យើងមិនដែលសួររកពាក្យសម្ងាត់របស់អ្នកទេ។",
  "feat.instant.t": "ទទួលបានភ្លាមៗក្នុងហ្គេម",
  "feat.instant.b": "ឋានៈ និង Pass នឹងបើកដោយស្វ័យប្រវត្តិ នៅពេលអ្នកចូល VAI KO VC លើកក្រោយ។",
  "feat.premium.t": "ទំនិញពិសេស",
  "feat.premium.b": "ទំនិញ និងកញ្ចប់ពិសេសដែលបានជ្រើសរើសសម្រាប់ VAI KO VC គ្រប់គ្រងដោយក្រុម VAI KO។",
  "how.title": "របៀបទិញ",
  "how.1.t": "ជ្រើសរើសទំនិញ",
  "how.1.b": "ជ្រើសរើសអ្វីដែលអ្នកចង់បានពីហាង។",
  "how.2.t": "ទិញនៅលើ Roblox",
  "how.2.b": "ចុច “ទិញឥឡូវ” រួចបញ្ជាក់ដោយ Robux របស់អ្នកនៅលើ roblox.com។",
  "how.3.t": "ចូលហ្គេម",
  "how.3.b": "ចូល VAI KO VC ម្តងទៀត៖ ទំនិញរបស់អ្នករួចរាល់ហើយ។",

  "store.eyebrow": "ហាង",
  "store.title": "ឋានៈ Pass និងកញ្ចប់ពិសេស",
  "store.subtitle": "តម្លៃគិតជា Robux។ រាល់ការទិញបញ្ចប់នៅលើ Roblox។",
  "store.category": "ប្រភេទ",
  "store.search": "ស្វែងរក",
  "store.searchPh": "ស្វែងរក VIP, ល្បឿន, អាវ…",
  "store.sort": "តម្រៀប",
  "sort.featured": "ពិសេស",
  "sort.asc": "តម្លៃ៖ ពីទាបទៅខ្ពស់",
  "sort.desc": "តម្លៃ៖ ពីខ្ពស់ទៅទាប",
  "store.count1": "ទំនិញ {n}",
  "store.countN": "ទំនិញ {n}",
  "store.comingSoon": "ឆាប់ៗនេះ",
  "store.comingBody": "កំពុងបន្ថែមទំនិញថ្មី។ សូមត្រឡប់មកវិញឆាប់ៗ!",
  "store.nothing": "រកមិនឃើញ",
  "store.showAll": "បង្ហាញទាំងអស់",

  "item.notFound": "រកមិនឃើញទំនិញ",
  "item.back": "ត្រឡប់ទៅហាង",
  "item.how.ugc": "ក្រោយពេលទិញ ទំនិញនឹងនៅក្នុង inventory Roblox របស់អ្នក។ ពាក់វាពីកម្មវិធី Avatar។",
  "item.how.bundle": "ក្រោយពេលទិញ សូមចូល VAI KO VC ម្តងទៀត។ អ្វីៗទាំងអស់ក្នុងកញ្ចប់នឹងបើកដោយស្វ័យប្រវត្តិ។",
  "item.how.other": "ក្រោយពេលទិញ សូមចូល VAI KO VC ម្តងទៀតដើម្បីទទួលវា។",
  "item.how.default": "ក្រោយពេលទិញ សូមចូល VAI KO VC ម្តងទៀត។ ឋានៈ ឬ Pass របស់អ្នកនឹងដំណើរការដោយស្វ័យប្រវត្តិ។",
  "item.payNote": "ការបង់ប្រាក់ធ្វើនៅលើ roblox.com។ កុំប្រាប់ពាក្យសម្ងាត់របស់អ្នកដល់នរណាម្នាក់។",
  "item.more": "ទំនិញស្រដៀងគ្នា",
  "item.breadcrumb": "ផ្លូវរុករក",

  "buy.soldOut": "អស់ស្តុក",
  "buy.comingSoon": "ឆាប់ៗនេះ",
  "buy.now": "ទិញឥឡូវ",
  "buy.aria": "ទិញ {name}",
  "buy.close": "បិទ",
  "buy.step1": "បើកទំនិញនៅលើ Roblox",
  "buy.step2": "ចុច Buy ហើយបញ្ជាក់ដោយ Robux របស់អ្នក",
  "buy.step3": "ចូល VAI KO VC ម្តងទៀត៖ វានឹងបើកដោយស្វ័យប្រវត្តិ",
  "buy.step3.ugc": "ពាក់វាពីទំព័រ Avatar របស់អ្នក",
  "buy.note": "អ្នកបង់នៅលើ roblox.com ដោយគណនីផ្ទាល់ខ្លួន។ កុំប្រាប់ពាក្យសម្ងាត់ដល់នរណាម្នាក់។",
  "buy.continue": "បន្តទៅ Roblox ↗",
  "stock.soldOut": "អស់ស្តុក",
  "stock.only": "នៅសល់តែ {n}",
  "stock.left": "នៅសល់ {n}",

  "footer.shop": "ហាង",
  "footer.play": "លេងហ្គេម",
  "footer.group": "ចូលរួម Group",
  "footer.note1": "រាល់ការទិញបញ្ចប់នៅលើ Roblox។ យើងនឹងមិនសួររកពាក្យសម្ងាត់ Roblox របស់អ្នកឡើយ។",
  "footer.note2": "Roblox និង Robux គឺជាពាណិជ្ជសញ្ញារបស់ Roblox Corporation។ {name} មិនមានទំនាក់ទំនង ឬការគាំទ្រពី Roblox Corporation ទេ។",
  "draft.preview": "ការមើលជាមុននៃការកែប្រែដែលមិនទាន់ Publish៖ មានតែអ្នកទេដែលមើលឃើញ។",
  "draft.publish": "Publish ក្នុង Studio",
  "nf.title": "រកមិនឃើញទំព័រ",
  "nf.body": "ទំព័រដែលអ្នកកំពុងស្វែងរកមិនមាន ឬត្រូវបានផ្លាស់ប្តូរ។",
  "nf.home": "ទៅទំព័រដើម",
  "nf.shop": "ចូលហាង",
  "loading": "កំពុងផ្ទុក…",

  "auth.title": "ចូល Studio",
  "auth.password": "ពាក្យសម្ងាត់",
  "auth.checking": "កំពុងពិនិត្យ…",
  "auth.signin": "ចូល",
  "studio.eyebrow": "អ្នកគ្រប់គ្រង",
  "studio.title": "Studio",
  "studio.subtitle": "បន្ថែមទំនិញ រូបភាព តម្លៃ ស្តុក និងតំណ Roblox ហើយរចនាហាង។ ការកែប្រែបង្ហាញនៅទីនេះមុន។ ចុច Publish ដើម្បីដាក់ឱ្យប្រើ។",
  "studio.sections": "ផ្នែកគ្រប់គ្រង",
  "studio.tab.items": "ទំនិញ",
  "studio.tab.stock": "ស្តុក",
  "studio.tab.shop": "កែហាង",
  "studio.tab.publish": "Publish",

  "items.count": "ទំនិញ {n}",
  "items.needLink": " · {n} នៅខ្វះតំណ Roblox",
  "items.add": "បន្ថែមទំនិញ",
  "items.added": "បានបន្ថែមទំនិញ",
  "items.saved": "បានរក្សាទុកទំនិញ",
  "items.deleted": "បានលុបទំនិញ",
  "items.emptyTitle": "ហាងរបស់អ្នកនៅទទេ",
  "items.emptyBody": "ចុច “បន្ថែមទំនិញ” ដើម្បីដាក់ទំនិញ តម្លៃ រូបភាព និងស្តុកដំបូង។",
  "items.hidden": "(លាក់)",
  "items.unlimited": "គ្មានកំណត់",
  "items.inStock": "ក្នុងស្តុក {n}",
  "items.noLink": "មិនទាន់មានតំណ Roblox៖ បង្ហាញ “ឆាប់ៗនេះ”",
  "items.confirm": "បញ្ជាក់",
  "items.up": "ផ្លាស់ {name} ឡើងលើ",
  "items.down": "ផ្លាស់ {name} ចុះក្រោម",
  "items.edit": "កែ {name}",
  "items.delete": "លុប {name}",

  "form.editTitle": "កែទំនិញ",
  "form.addTitle": "បន្ថែមទំនិញ",
  "form.type": "ប្រភេទ",
  "form.price": "តម្លៃ (Robux)",
  "form.picture": "រូបភាព",
  "form.noPicture": "គ្មានរូប",
  "form.loading": "កំពុងផ្ទុក…",
  "form.change": "ប្តូររូបភាព",
  "form.upload": "ដាក់រូបភាព",
  "form.remove": "ដករូបភាពចេញ",
  "form.name": "ឈ្មោះ",
  "form.namePh": "ឧ. VIP Rank",
  "form.link": "តំណ Roblox (Game Pass ឬទំនិញ)",
  "form.linkHelp": "ទុកទទេ ដើម្បីបង្ហាញ “ឆាប់ៗនេះ”។ ទទួលតែតំណ roblox.com ប៉ុណ្ណោះ។",
  "form.desc": "ការពិពណ៌នា",
  "form.perks": "អត្ថប្រយោជន៍ (មួយបន្ទាត់មួយ)",
  "form.badge": "ស្លាក",
  "form.noBadge": "គ្មានស្លាក",
  "form.colour": "ពណ៌",
  "form.limited": "ស្តុកមានកំណត់",
  "form.units": "ចំនួននៅសល់",
  "form.unlimitedHelp": "គ្មានកំណត់៖ Game Pass ធម្មតាមិនដែលអស់ទេ។",
  "form.show": "បង្ហាញក្នុងហាង",
  "form.featured": "ដាក់ពិសេសលើទំព័រដើម",
  "form.cancel": "បោះបង់",
  "form.save": "រក្សាទុក",
  "form.badFile": "សូមជ្រើសរូបភាព PNG, JPG, WebP ឬ GIF។",
  "form.badImage": "មិនអាចអានរូបភាពនោះបានទេ។",

  "st.limitedItems": "ទំនិញមានកំណត់",
  "st.units": "ចំនួនក្នុងស្តុក",
  "st.low": "ជិតអស់",
  "st.soldOut": "អស់ស្តុក",
  "st.restock": "ត្រូវបំពេញស្តុក៖",
  "st.refillTo": "បំពេញទាំងអស់ដល់",
  "st.refillAmount": "ចំនួនបំពេញ",
  "st.refillAll": "បំពេញទាំងអស់",
  "st.refilled": "បានបំពេញទំនិញ {n} ដល់ {to}។",
  "st.needOne": "សូមវាយលេខចាប់ពី 1 ឡើងទៅ។",
  "st.needZero": "សូមវាយលេខចាប់ពី 0 ឡើងទៅ។",
  "st.search": "ស្វែងរក",
  "st.filter": "តម្រងស្តុក",
  "f.all": "ទាំងអស់",
  "f.limited": "មានកំណត់",
  "f.low": "ជិតអស់",
  "f.sold_out": "អស់",
  "f.unlimited": "គ្មានកំណត់",
  "st.help": "ចុច “លក់ 1” ពេលមានគេទិញ ឬ “បន្ថែម” ពេលអ្នកមានបន្ថែម។ ការកែប្រែរក្សាទុកជាសេចក្តីព្រាង។ ចុច Publish ដើម្បីបង្ហាញដល់អ្នកទាំងអស់គ្នា។ ទំនិញដែលនៅសល់ {n} ឬតិចជាងនេះ នឹងបង្ហាញ “នៅសល់តែ N”។",
  "st.noMatch": "រកមិនឃើញ។",
  "st.emptyTitle": "មិនទាន់មានទំនិញ",
  "st.emptyBody": "សូមបន្ថែមទំនិញនៅផ្ទាំង ទំនិញ ជាមុនសិន។",
  "st.inStock": "ក្នុងស្តុក",
  "st.unlimitedNote": "គ្មានកំណត់៖ មានជានិច្ច។",
  "st.makeLimited": "ដាក់កំណត់",
  "st.makeLimitedAria": "ដាក់កំណត់ស្តុក {name}",
  "st.makeUnlimitedAria": "ធ្វើឱ្យ {name} គ្មានកំណត់",
  "st.sold1": "លក់ 1",
  "st.sold1Aria": "លក់ {name} មួយ",
  "st.addNAria": "បន្ថែម {n} {name}",
  "st.amount": "ចំនួន",
  "st.amountAria": "ចំនួនសម្រាប់ {name}",
  "st.add": "បន្ថែម",
  "st.addAria": "បន្ថែមចំនួនទៅ {name}",
  "st.set": "កំណត់",
  "st.setAria": "កំណត់ស្តុក {name}",
  "st.nowLimited": "ឥឡូវមានកំណត់",
  "st.setTo": "កំណត់ជា {n}",
  "st.soldNote": "−1 បានលក់",
  "st.unlimited": "គ្មានកំណត់",

  "ss.text": "អត្ថបទហាង",
  "ss.shopName": "ឈ្មោះហាង",
  "ss.tagline": "ពាក្យស្លោក (ក្រោមឡូហ្គោ)",
  "ss.heroTitle": "ចំណងជើងទំព័រដើម (English)",
  "ss.heroTitleKm": "ចំណងជើងទំព័រដើម (ខ្មែរ)",
  "ss.heroHighlight": "ពាក្យលេចធ្លោ (ពណ៌ចម្រុះ)",
  "ss.heroSubtitle": "ចំណងជើងរងទំព័រដើម (English)",
  "ss.heroSubtitleKm": "ចំណងជើងរងទំព័រដើម (ខ្មែរ)",
  "ss.announcement": "របារប្រកាស (English)",
  "ss.announcementKm": "របារប្រកាស (ខ្មែរ)",
  "ss.gameUrl": "តំណហ្គេម (roblox.com/games/…)",
  "ss.groupUrl": "តំណ Group (roblox.com/communities/…)",
  "ss.supportText": "អត្ថបទជំនួយខាងក្រោម (English)",
  "ss.supportTextKm": "អត្ថបទជំនួយខាងក្រោម (ខ្មែរ)",
  "ss.footerText": "បន្ទាត់រក្សាសិទ្ធិខាងក្រោម",
  "ss.showAnn": "បង្ហាញរបារប្រកាស",
  "ss.theme": "ពណ៌ហាង",
  "ss.preview": "មើលជាមុន",
  "ss.save": "រក្សាទុកការកែប្រែ",
  "ss.allSaved": "បានរក្សាទុកទាំងអស់",
  "ss.restore": "ដាក់អត្ថបទដើមវិញ",
  "ss.saved": "បានរក្សាទុកក្នុងការមើលជាមុន។ ចុច Publish ដើម្បីដាក់ឱ្យប្រើ។",

  "pub.title": "Publish ការកែប្រែរបស់អ្នក",
  "pub.hasDraft": "អ្នកមានការកែប្រែមិនទាន់ Publish។ ភ្ញៀវនៅតែឃើញហាងចាស់ រហូតដល់អ្នក Publish។",
  "pub.noDraft": "គ្មានការកែប្រែមិនទាន់ Publish៖ ភ្ញៀវឃើញដូចអ្វីដែលអ្នកឃើញ។",
  "pub.step1": "ចុច “ចម្លងទិន្នន័យហាង”។",
  "pub.step2": "ផ្ញើវាទៅ Claude (“publish this”) ឬបិទភ្ជាប់ជំនួស DEFAULT_SHOP ក្នុង src/lib/shop-data.ts នៅលើ GitHub។",
  "pub.step3": "វេបសាយនឹងសាងសង់ឡើងវិញ ហើយដំណើរការក្នុងរយៈពេលប្រហែលមួយនាទី។",
  "pub.copy": "ចម្លងទិន្នន័យហាង",
  "pub.copied": "បានចម្លង! ផ្ញើវាទៅ Claude ឬបិទភ្ជាប់ក្នុង shop-data.ts នៅលើ GitHub។",
  "pub.blocked": "ការចម្លងត្រូវបានរារាំង៖ សូមជ្រើសអត្ថបទខាងក្រោម ហើយចម្លងដោយដៃ។",
  "pub.json": "ទិន្នន័យហាង JSON",
  "pub.loadTitle": "ផ្ទុកទិន្នន័យហាង",
  "pub.loadBody": "បិទភ្ជាប់ទិន្នន័យហាង ដើម្បីបន្តកែនៅទីនេះ។",
  "pub.paste": "បិទភ្ជាប់ទិន្នន័យហាង",
  "pub.load": "ផ្ទុកចូលការមើលជាមុន",
  "pub.loaded": "បានផ្ទុកចូលការមើលជាមុន។",
  "pub.discard": "បោះបង់ការកែប្រែមិនទាន់ Publish",
  "pub.yesDiscard": "បាទ/ចាស បោះបង់",
  "pub.cancel": "បោះបង់",
};

/** Khmer versions of the error messages the shop data layer returns in English. */
const ERR_KM: Record<string, string> = {
  "Wrong password.": "ពាក្យសម្ងាត់មិនត្រឹមត្រូវ។",
  "Admin access required.": "ត្រូវការសិទ្ធិអ្នកគ្រប់គ្រង។",
  "Name must be at least 2 characters.": "ឈ្មោះត្រូវមានយ៉ាងតិច 2 តួអក្សរ។",
  "Robux price must be a whole number, 1 or more.": "តម្លៃ Robux ត្រូវជាចំនួនគត់ ចាប់ពី 1 ឡើងទៅ។",
  "The link must be a https://www.roblox.com/... Game Pass or item link.": "តំណត្រូវតែជាតំណ Game Pass ឬទំនិញ https://www.roblox.com/...។",
  "The picture must be an uploaded image (PNG, JPG, WebP or GIF).": "រូបភាពត្រូវតែជារូបដែលបានដាក់ (PNG, JPG, WebP ឬ GIF)។",
  "The picture is too large. Try a smaller image.": "រូបភាពធំពេក។ សូមសាកល្បងរូបតូចជាងនេះ។",
  "Stock must be a whole number, 0 or more (or unlimited).": "ស្តុកត្រូវជាចំនួនគត់ ចាប់ពី 0 ឡើងទៅ (ឬគ្មានកំណត់)។",
  "Shop name is too short.": "ឈ្មោះហាងខ្លីពេក។",
  "Game and group links must be roblox.com links.": "តំណហ្គេម និង Group ត្រូវតែជាតំណ roblox.com។",
  "This is not VAI KO shop data.": "នេះមិនមែនជាទិន្នន័យហាង VAI KO ទេ។",
  "Could not read that JSON.": "មិនអាចអាន JSON នោះបានទេ។",
};

const DICT: Record<Lang, Record<TKey, string>> = { en, km };

interface I18nValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  /** Translate a key, filling {placeholders}. */
  t: (key: TKey, vars?: Record<string, string | number>) => string;
  /** Translate an English error message from the data layer when a Khmer version exists. */
  te: (message: string) => string;
  /** Pick the Khmer text when Khmer is on and it isn't empty, otherwise the English text. */
  pick: (english: string, khmer?: string) => string;
}

const I18nContext = createContext<I18nValue | null>(null);

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("km");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(LANG_KEY);
      if (saved === "en" || saved === "km") setLangState(saved);
    } catch {
      /* storage unavailable: keep the default */
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try {
      window.localStorage.setItem(LANG_KEY, l);
    } catch {
      /* ignore */
    }
  }, []);

  const value = useMemo<I18nValue>(() => {
    const dict = DICT[lang];
    return {
      lang,
      setLang,
      t: (key, vars) => {
        let s = dict[key] ?? en[key] ?? key;
        if (vars) for (const [k, v] of Object.entries(vars)) s = s.split(`{${k}}`).join(String(v));
        return s;
      },
      te: (m) => (lang === "km" ? (ERR_KM[m] ?? m) : m),
      pick: (english, khmer) => (lang === "km" && khmer && khmer.trim() ? khmer : english),
    };
  }, [lang, setLang]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useT(): I18nValue {
  const v = useContext(I18nContext);
  if (!v) throw new Error("useT must be used inside LangProvider");
  return v;
}

/** Two-button switch: ខ្មែរ | EN */
export function LangToggle({ className = "" }: { className?: string }) {
  const { lang, setLang, t } = useT();
  return (
    <div role="group" aria-label={t("lang.label")} className={`flex items-center rounded-xl border border-amber-400/30 bg-black/30 p-0.5 text-xs font-bold ${className}`} data-testid="lang-toggle">
      {(["km", "en"] as const).map((l) => (
        <button
          key={l}
          type="button"
          aria-pressed={lang === l}
          onClick={() => setLang(l)}
          className={`rounded-[10px] px-2.5 py-1.5 transition ${lang === l ? "bg-brand-gradient text-white shadow" : "text-zinc-400 hover:text-white"}`}
          data-testid={`lang-${l}`}
        >
          {l === "km" ? "ខ្មែរ" : "EN"}
        </button>
      ))}
    </div>
  );
}
