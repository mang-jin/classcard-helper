var ggomsiu_token = localStorage.getItem("classcardhelper:csrf_token"); // csrf_token
function ggomsiu(unit_idx, activity) {
  // requires: set_idx,activity,user_idx,view_cnt,class_idx,score,csrf_token
  fetch("https://www.classcard.net/ViewSetAsync/resetAllLog", {
    headers: {
      accept: "application/json, text/javascript, */*; q=0.01",
      "accept-language": "ko-KR,ko;q=0.9,en-US;q=0.8,en;q=0.7",
      "content-type": "application/x-www-form-urlencoded; charset=UTF-8",
      "sec-ch-ua":
        '"Not)A;Brand";v="8", "Chromium";v="138", "Google Chrome";v="138"',
      "sec-ch-ua-arch": '"x86"',
      "sec-ch-ua-bitness": '"64"',
      "sec-ch-ua-full-version": '"138.0.7204.102"',
      "sec-ch-ua-full-version-list":
        '"Not)A;Brand";v="8.0.0.0", "Chromium";v="138.0.7204.102", "Google Chrome";v="138.0.7204.102"',
      "sec-ch-ua-mobile": "?0",
      "sec-ch-ua-model": '""',
      "sec-ch-ua-platform": '"Windows"',
      "sec-ch-ua-platform-version": '"15.0.0"',
      "sec-ch-ua-wow64": "?0",
      "sec-fetch-dest": "empty",
      "sec-fetch-mode": "cors",
      "sec-fetch-site": "same-origin",
      "x-requested-with": "XMLHttpRequest",
    },
    body: `set_idx=${unit_idx}&activity=${activity}&user_idx=${user_idx}&view_cnt=10&class_idx=${class_idx}&score=1&csrf_token=${ggomsiu_token}`,
    method: "POST",
    mode: "cors",
    credentials: "include",
  }).then((v) => {
    console.log(v);
  });
}

function newt_getCookie(name) {
  const value = document.cookie
    .split("; ")
    .find((row) => row.startsWith(name + "="));
  return value ? value.split("=")[1] : null;
}

var unit_list = Array.from(document.getElementsByClassName("std"));
unit_list.forEach((u) => {
  var mem_btn = document.createElement("button");
  mem_btn.textContent = "암기";
  var idx = u.getAttribute("data-idx");
  mem_btn.onclick = () => {
    ggomsiu(idx, 1);
  };
  var recall = document.createElement("button");
  recall.textContent = "리콜";
  var idx = u.getAttribute("data-idx");
  recall.onclick = () => {
    ggomsiu(idx, 2);
  };
  var spell = document.createElement("button");
  spell.textContent = "스펠";
  var idx = u.getAttribute("data-idx");
  spell.onclick = () => {
    ggomsiu(idx, 3);
  };
  u.appendChild(mem_btn);
  u.appendChild(recall);
  u.appendChild(spell);
});

//_0x468edc(0x282, 'zu4X')=okPcD
//_0x40698e[_0x468edc(0x282, 'zu4X')]=function(_0x530546, _0x2661ea) {return _0x530546(_0x2661ea);}
//_0x40698e['eVAfQ']=#xscdvf
//_0x1d3b6b=제이쿼리=$

//_0x40698e[_0x468edc(0x282, 'zu4X')](_0x1d3b6b, _0x40698e['eVAfQ'])[_0x457633(0x168)]()
// _0x40698e = {
//         'okPcD': function(_0x530546, _0x2661ea) {
//             return _0x530546(_0x2661ea);
//         },
//         'tJozA': _0x5bc1e9(0x257),
//         'NiprE': _0x251821(0x258),
//         'xZbtA': function(_0x4e2555, _0x4ce9d2) {
//             return _0x4e2555(_0x4ce9d2);
//         },
//         'TazZG': _0x251821(0x17c),
//         'RfehT': _0x5bc1e9(0x2a7),
//         'LuBOM': function(_0x39a631, _0x3a04a6) {
//             return _0x39a631 == _0x3a04a6;
//         },
//         'CsdFy': function(_0x4a8b33, _0x201aa4) {
//             return _0x4a8b33 == _0x201aa4;
//         },
//         'pNZEA': 'skip\x20end',
//         'WGpmf': 'end_type\x201',
//         'YGgJL': function(_0xa37578, _0x55c561, _0x27092f) {
//             return _0xa37578(_0x55c561, _0x27092f);
//         },
//         'tmupX': _0x5bc1e9(0x21b),
//         'TUvYI': function(_0x3d5916) {
//             return _0x3d5916();
//         },
//         'PrwAN': function(_0x47653c, _0x345d41) {
//             return _0x47653c + _0x345d41;
//         },
//         'mFhGn': _0x5bc1e9(0x1ba),
//         'FmTgZ': function(_0x2e08fd, _0x1051ba) {
//             return _0x2e08fd(_0x1051ba);
//         },
//         'cyBzb': function(_0x380f37, _0x3a823c) {
//             return _0x380f37 == _0x3a823c;
//         },
//         'Ddexr': function(_0x58a51f, _0x3e45aa) {
//             return _0x58a51f(_0x3e45aa);
//         },
//         'HsyjP': _0x5bc1e9(0x261),
//         'Qhgrn': function(_0x171cf7, _0x2ce97c) {
//             return _0x171cf7 * _0x2ce97c;
//         },
//         'YtETx': function(_0x5705cb, _0x40147e) {
//             return _0x5705cb + _0x40147e;
//         },
//         'VknpU': '#study_end\x20.next-repeat-percent',
//         'vAGyC': function(_0x1fd368, _0x44828e) {
//             return _0x1fd368 * _0x44828e;
//         },
//         'SEpMg': function(_0x221662, _0x3373b7) {
//             return _0x221662 % _0x3373b7;
//         },
//         'ETvcr': function(_0x4cd98b, _0x454065) {
//             return _0x4cd98b >= _0x454065;
//         },
//         'EHDHQ': function(_0x54fd2b, _0x4196cd) {
//             return _0x54fd2b == _0x4196cd;
//         },
//         'XhnGU': function(_0x24c547, _0x24627a) {
//             return _0x24c547 + _0x24627a;
//         },
//         'oWZnd': function(_0x2ca011, _0x3a0be3) {
//             return _0x2ca011(_0x3a0be3);
//         },
//         'eyCgd': function(_0x3dad35, _0x26aa5f) {
//             return _0x3dad35 * _0x26aa5f;
//         },
//         'HepBc': '#btn_start',
//         'YJfYk': function(_0x376a98, _0x285dcc) {
//             return _0x376a98(_0x285dcc);
//         },
//         'ZyyCi': function(_0x248f66, _0x1d193f) {
//             return _0x248f66 == _0x1d193f;
//         },
//         'amtFJ': _0x5157c0(0x2c3, '1R)1'),
//         'ioiAG': '#study_end\x20.btn-study-end-repeat',
//         'xcdKS': function(_0x39542a) {
//             return _0x39542a();
//         },
//         'bJYsX': function(_0x2cfade, _0x208ae8) {
//             return _0x2cfade(_0x208ae8);
//         },
//         'uRhgu': _0x5bc1e9(0x2a3),
//         'EFHYQ': _0x5157c0(0x240, 'klcz'),
//         'jgxID': function(_0x367bbe, _0x38594f) {
//             return _0x367bbe == _0x38594f;
//         },
//         'RjonY': _0x251821(0x237),
//         'SJQIW': 'function',
//         'SLwck': function(_0x144889) {
//             return _0x144889();
//         },
//         'wLvEH': function(_0x341ee7, _0x5146ff) {
//             return _0x341ee7(_0x5146ff);
//         },
//         'hOjmk': function(_0x9d616d, _0x2759f9) {
//             return _0x9d616d(_0x2759f9);
//         },
//         'UPAcQ': function(_0x4076e8) {
//             return _0x4076e8();
//         },
//         'NjGCG': _0x5bc1e9(0x19b),
//         'ZowCx': _0x5157c0(0x2a4, 'szd2'),
//         'eVAfQ': '#xscdvf',
//         'vODHr': function(_0x40d474, _0x23e509) {
//             return _0x40d474 == _0x23e509;
//         },
//         'uuEmB': function(_0x1aacc9, _0x253905) {
//             return _0x1aacc9 == _0x253905;
//         },
//         'sDZqS': function(_0x17707d, _0x433893) {
//             return _0x17707d === _0x433893;
//         },
//         'EQGRo': _0x5157c0(0x1f9, 'LVG3'),
//         'fTzMN': 'is_repeat_study',
//         'QliZV': function(_0x1732c7, _0x3c4290) {
//             return _0x1732c7 == _0x3c4290;
//         },
//         'gCaGT': function(_0x390633, _0x49ba06) {
//             return _0x390633 == _0x49ba06;
//         },
//         'oEuGE': ':checked',
//         'ZKHfF': _0x5bc1e9(0x175),
//         'oNFgs': _0x251821(0x20e),
//         'HkcXD': _0x5bc1e9(0x1ca),
//         'YPMtE': 'POST',
//         'NZKvW': _0x5bc1e9(0x167),
//         'mLrdR': function(_0x14e44d) {
//             return _0x14e44d();
//         },
//         'sXLSZ': function(_0x518bbe, _0x1bddd0) {
//             return _0x518bbe(_0x1bddd0);
//         },
//         'UHybp': _0x5157c0(0x2c0, 'ORxX'),
//         'jstan': _0x5157c0(0x216, '3AV@'),
//         'MLCJO': _0x5157c0(0x151, 'jkVJ'),
//         'IWjVV': function(_0x1f0fa9, _0x5ae998) {
//             return _0x1f0fa9(_0x5ae998);
//         },
//         'hXZPD': function(_0x971092, _0xeed34b) {
//             return _0x971092 < _0xeed34b;
//         },
//         'JaSkJ': function(_0x18f694, _0x462042) {
//             return _0x18f694 + _0x462042;
//         },
//         'FEEmF': _0x5157c0(0x152, 'lC45'),
//         'duAFg': function(_0x5b9645, _0x50be89) {
//             return _0x5b9645(_0x50be89);
//         },
//         'bSYOx': _0x5157c0(0x1b4, '1tbf'),
//         'LrIlk': function(_0x4b393b, _0x4098f6) {
//             return _0x4b393b != _0x4098f6;
//         },
//         'zGxUB': function(_0x489aeb, _0xd37185) {
//             return _0x489aeb < _0xd37185;
//         },
//         'pbaSJ': function(_0x4dec5b, _0x2f047f) {
//             return _0x4dec5b == _0x2f047f;
//         },
//         'KdjyX': _0x5157c0(0x247, '^hio'),
//         'VEqka': _0x5157c0(0x135, 'v4pv'),
//         'NVKmm': _0x251821(0x185),
//         'DJOAN': function(_0x3d23ac) {
//             return _0x3d23ac();
//         },
//         'FCuRw': _0x5157c0(0x1c6, 'jkVJ'),
//         'hnfvM': function(_0x39d6f1, _0xd024b) {
//             return _0x39d6f1 == _0xd024b;
//         },
//         'VQSvU': function(_0x39bf4a, _0x5d8eab) {
//             return _0x39bf4a(_0x5d8eab);
//         },
//         'LjQgI': '.selScope:checked',
//         'azTtK': _0x5157c0(0x194, 'jkVJ'),
//         'Lgwbh': function(_0x1c73cc) {
//             return _0x1c73cc(); // here!
//         },
//         'HUPft': function(_0x4ca37a, _0x44ed8d, _0x5d8d28) {
//             return _0x4ca37a(_0x44ed8d, _0x5d8d28);
//         },
//         'KgoOV': function(_0x5add03, _0x387aaa) {
//             return _0x5add03(_0x387aaa);
//         },
//         'isumD': 'score',
//         'BLsua': _0x5bc1e9(0x22a),
//         'KOvzE': function(_0x36e787) {
//             return _0x36e787();
//         },
//         'lEAuL': _0x5bc1e9(0x270),
//         'XaMUG': function(_0x3e87c3, _0x5aac06) {
//             return _0x3e87c3(_0x5aac06);
//         },
//         'XaBqO': _0x251821(0x23d),
//         'yyeqE': function(_0x163d4d, _0x4b5994) {
//             return _0x163d4d + _0x4b5994;
//         },
//         'SKdqC': _0x5157c0(0x2bf, '4hjA'),
//         'PuHVa': _0x5bc1e9(0x22f),
//         'sQttU': _0x5157c0(0x186, '7gc8'),
//         'YemRw': _0x5157c0(0x1e9, 'jkVJ'),
//         'VIiky': function(_0x1ebf1d, _0x252568) {
//             return _0x1ebf1d(_0x252568);
//         },
//         'FonNp': '!!!!!!CANCEL\x20REPEAT!!!!',
//         'PcSGE': function(_0x3323be, _0x5d0459, _0xbd2d3b) {
//             return _0x3323be(_0x5d0459, _0xbd2d3b);
//         },
//         'tuWNl': function(_0x2ee10d) {
//             return _0x2ee10d();
//         },
//         'VpwFE': function(_0x5c4034, _0x2b1c1f) {
//             return _0x5c4034 === _0x2b1c1f;
//         },
//         'NNqXq': function(_0x2c85ff, _0x4f527f) {
//             return _0x2c85ff + _0x4f527f;
//         },
//         'oMfja': function(_0x27f151, _0x3f5a9a) {
//             return _0x27f151 != _0x3f5a9a;
//         },
//         'vSguX': function(_0xafa3a, _0x68f9ab) {
//             return _0xafa3a == _0x68f9ab;
//         },
//         'VrzwZ': function(_0x58ecf2, _0x300abb) {
//             return _0x58ecf2 == _0x300abb;
//         },
//         'cGDij': _0x5157c0(0x214, 'dlW)'),
//         'ZJMIu': function(_0x3261ce, _0x3fa71d) {
//             return _0x3261ce(_0x3fa71d);
//         },
//         'wHoxl': function(_0x1c3e09, _0xe4746a) {
//             return _0x1c3e09(_0xe4746a);
//         },
//         'ZxKTI': function(_0x5a2e4a, _0x12f757) {
//             return _0x5a2e4a * _0x12f757;
//         },
//         'EUVvv': function(_0x2462e9, _0x55d612) {
//             return _0x2462e9 + _0x55d612;
//         },
//         'mJgVv': function(_0x243ba6, _0x87436a) {
//             return _0x243ba6 + _0x87436a;
//         },
//         'eDxBF': function(_0x2cea19, _0x175d39) {
//             return _0x2cea19 < _0x175d39;
//         },
//         'sfIPy': function(_0x1fecc9) {
//             return _0x1fecc9();
//         },
//         'mDCpq': function(_0x167229, _0x1405c7) {
//             return _0x167229(_0x1405c7);
//         },
//         'NfIrJ': function(_0x32aa49, _0x4d1dc7) {
//             return _0x32aa49 + _0x4d1dc7;
//         },
//         'Tweoe': function(_0xbd16fc, _0x4ad5fd) {
//             return _0xbd16fc == _0x4ad5fd;
//         },
//         'MaUsO': function(_0x42bdd8) {
//             return _0x42bdd8();
//         },
//         'aqpNQ': function(_0x4611ab, _0x406b74) {
//             return _0x4611ab < _0x406b74;
//         },
//         'PMOpY': function(_0x2c156d, _0x40eb8a) {
//             return _0x2c156d < _0x40eb8a;
//         },
//         'ImfUy': _0x251821(0x1a2),
//         'zaClv': _0x5157c0(0x1c7, 'K6I2'),
//         'qzgal': _0x251821(0x172),
//         'uytee': function(_0x3405d8, _0x203d7b) {
//             return _0x3405d8(_0x203d7b);
//         },
//         'muGCX': function(_0x586750, _0x1f9f61) {
//             return _0x586750(_0x1f9f61);
//         },
//         'NmsVo': _0x5157c0(0x148, 'LVG3'),
//         'OHiCa': function(_0x16b478, _0x41520f) {
//             return _0x16b478(_0x41520f);
//         },
//         'ewGtq': '#study_end\x20.btn-study-end-unknow',
//         'FzwLb': _0x251821(0x161),
//         'MUKNV': function(_0x39ccba, _0x2a8654) {
//             return _0x39ccba(_0x2a8654);
//         },
//         'kXnJR': _0x5157c0(0x260, 'dlW)'),
//         'TmKFB': '#study_end\x20.btn-study-end-next-section2'
//     };
