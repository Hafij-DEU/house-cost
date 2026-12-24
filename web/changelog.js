// The releases shown under "What's new", newest first: [kind, English, Turkish].
// Every new version adds its entry here first; the first version must be package.json's.
(function (root) {
  'use strict';
  const releases = [
    { version: '0.2.0', date: '2026-12-24', changes: [
      ['new', 'The Android app counts how many devices use it: once a day it sends its version, the system and a code that changes every month, no name and no entries. Turn it off with Count this device in Settings.',
        'Android uygulaması kaç cihazın onu kullandığını sayar: günde bir kez sürümünü, sistemi ve her ay değişen bir kodu gönderir; ad ve harcama göndermez. Ayarlar’daki Bu cihazı say ile kapatabilirsin.'],
      ['new', 'What’s new: this window opens once after an update. You find it again in Settings.',
        'Yenilikler: bu pencere her güncellemeden sonra bir kez açılır. Ayarlar’da tekrar bulabilirsin.'],
    ] },
    { version: '0.1.8', date: '2026-11-24', changes: [
      ['new', 'Bank details: each person can save their full name and IBAN. Shared expenses and the You owe panel show where to send the money, with buttons to copy.',
        'Banka bilgileri: herkes tam adını ve IBAN’ını kaydedebilir. Ortak harcamalar ve borç paneli paranın nereye gönderileceğini kopyalama düğmeleriyle gösterir.'],
      ['improved', 'The IBAN is checked when you save it.', 'IBAN kaydedilirken denetlenir.'],
    ] },
    { version: '0.1.7', date: '2026-11-22', changes: [
      ['fixed', 'Sync no longer breaks when a removed member still has an expense from another device.',
        'Çıkarılan bir üyenin başka bir cihazda harcaması kaldığında eşitleme artık bozulmuyor.'],
      ['fixed', 'A damaged saved state is kept aside instead of being replaced with an empty one.',
        'Bozulan kayıt artık boş bir kayıtla değiştirilmiyor, kenarda saklanıyor.'],
      ['improved', 'Android: the system bars follow the light and dark theme.', 'Android: sistem çubukları açık ve koyu temaya uyuyor.'],
    ] },
    { version: '0.1.6', date: '2026-11-03', changes: [
      ['new', 'People tab: everyone in one list with where they stand.', 'Kişiler sekmesi: herkes durumuyla birlikte tek listede.'],
      ['improved', 'The GitHub sync status is a coloured badge, and its fields fold away once you are connected.',
        'GitHub eşitleme durumu renkli bir rozet oldu; bağlandıktan sonra alanlar kapanıyor.'],
    ] },
  ];
  if (typeof module !== 'undefined' && module.exports) module.exports = releases;
  else root.HouseChangelog = releases;
})(typeof window !== 'undefined' ? window : globalThis);
