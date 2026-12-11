/* Local classroom login for the static/offline game.
 * This browser-side gate is not server-side access control.
 * Password verifiers: PBKDF2-SHA256, 100,000 iterations, per-account random salt.
 */
(function () {
'use strict';

// The live account list is accounts.json, managed from the admin/ page. This built-in
// list is only the fallback for when that file cannot be read (e.g. opened from a file).
var ACCOUNTS = {
  "user01": {
    "salt": "ed2350bf6ed35ace3e7d96903601bcba",
    "hash": "21b23deed9a17c52af14051c5292695a52c6ca48322d6a3551ef85091bffae7f",
    "role": "student"
  },
  "user02": {
    "salt": "5826a5f41dd1333cc28f63091b457808",
    "hash": "aea3b87f2fa50bf05fc1a136f9a3723355c8df38ac69a5e79d4a82f8f29ecb87",
    "role": "student"
  },
  "user03": {
    "salt": "f72558cd06af082103c9d7e385ccdebf",
    "hash": "c8ae3641535d7cd1d19ec1ce61aad9201bf0bb4f105b3dac027dc41ae4b44b3b",
    "role": "student"
  },
  "user04": {
    "salt": "976625ff41e78bfdada43be3c5bd9c01",
    "hash": "d5269885ed42866a0c9b903138ce1965d760eb76a0f19f2b72e14a65eac19e5d",
    "role": "student"
  },
  "user05": {
    "salt": "34403d48d49e3e7211c2974c764b1e2d",
    "hash": "b81f1a3eeceb5c546c7ee3bdf3a285a575a4ba61cee8391bb45058ca842c0637",
    "role": "student"
  },
  "user06": {
    "salt": "d7dc864be7a5ee10d59f2bdf873cc681",
    "hash": "84408c5aed07d1ab404970d5dc34e17fd9f56fbafca4bbce8f60124096e87240",
    "role": "student"
  },
  "user07": {
    "salt": "9297fa3564a2428ea95a8d3e21f873ed",
    "hash": "7874522dfd5005ecc84c77042edecd0238213fd011fbdead7974176ef7e4ec4e",
    "role": "student"
  },
  "user08": {
    "salt": "61d5cc4bc0e043b1c39556a00aa606e9",
    "hash": "3f1abc625242c3651bc01b70926e1ff8040bcb16fa4fad17f35afa63be511a40",
    "role": "student"
  },
  "user09": {
    "salt": "85f76a71b46dfb482dc3e38fcfe452da",
    "hash": "432e24b0085210a45e8497bc280025b8576aa589c1312c14f1d8343bec80012c",
    "role": "student"
  },
  "user10": {
    "salt": "d82a1e2a2a7581d98b4bae7f45ebfd04",
    "hash": "4b476884a8d2daebd5bc5d8df72c1c764873601ab83ef894d8e063c5abf01e1a",
    "role": "student"
  },
  "user11": {
    "salt": "0a93bb0990715458a90b6f3c3adb809e",
    "hash": "f595a1616069770fefa77b3d31ada5dd1599b3328d45af6bcd3a2d52359154a6",
    "role": "student"
  },
  "user12": {
    "salt": "3e98547e7ba9faebecc71a4c03ae4c2c",
    "hash": "541c827e4d468c70b26e78fe487add7ab39ebd64411fe654a14d81866bbd0eb5",
    "role": "student"
  },
  "user13": {
    "salt": "bf48945d499caf3ff98559a1715804a3",
    "hash": "c64c49dc37cccf439ae9441751fc1d1921ede447e8d5cc861cf151b33057c3ec",
    "role": "student"
  },
  "user14": {
    "salt": "dc878f5e53a1e8c74a474ec26d5123c6",
    "hash": "6f2737e86b3cfb2b42565a575cef9c6fab0e83d4d6d12f484712489311d37572",
    "role": "student"
  },
  "user15": {
    "salt": "ed920779ff221164f44484f14dff9687",
    "hash": "4de0e9e25a6d2468d5250a889b449736ca5061969ea908d0ca0fe3907065c513",
    "role": "student"
  },
  "user16": {
    "salt": "d5cb4ddc1681e7a5b412f37922b5912f",
    "hash": "ae019c4b25f975209dfb242dd78db5b6f4378f4193ed28b38a0d5d8efff6c8f7",
    "role": "student"
  },
  "user17": {
    "salt": "a5d398b6e5805e37f8d7c09b8a4ca073",
    "hash": "da5d6dad72a10e98adc1d4e6eb5a85386b51b2b247ba6eb91924f6e5fe04c4e6",
    "role": "student"
  },
  "user18": {
    "salt": "2b452e22604fc2ead7140a26971ee54e",
    "hash": "fddca777e4be91fddabbb31947dd56b603ae7bb1e6b0796c8458dd3d0d32fb6e",
    "role": "student"
  },
  "user19": {
    "salt": "51a9cc5dffdd1640f630945e377d05bc",
    "hash": "159eaef372791d42163a0d08731fb72773c99c8a054106c98e28f8df605fb8db",
    "role": "student"
  },
  "user20": {
    "salt": "59309d94d5008dfa5f528e65f25a4470",
    "hash": "7ad0cda62b917b1b5e857bb727f80f116f4d09d9d2af8a4cf69673aadd1e909f",
    "role": "student"
  },
  "user21": {
    "salt": "a9884cc616d4b7235a27dfa480d86de0",
    "hash": "9528fcdf275790134d47b12ed81dbe8815a158084515b76999221c222eec3500",
    "role": "student"
  },
  "user22": {
    "salt": "04154328e9caa387d70591a714bc81a5",
    "hash": "75e5375cc3666d018b0a63ae40b483d6a96d0d70aba0c07369dc8365fa698b45",
    "role": "student"
  },
  "user23": {
    "salt": "c5d19a96d07207a7494353f75c996bc1",
    "hash": "56626e86b0cb6fb076a8713501d1d5e729522e31281c3ae856d5f943d7acd0ca",
    "role": "student"
  },
  "user24": {
    "salt": "1bd5ceaa938ca4b081725f77e63fa15d",
    "hash": "10895214f7700b9ff5f8d79a764c42a1b95572373053930e88e8cde423a4b21a",
    "role": "student"
  },
  "user25": {
    "salt": "bcf46f419d76010cb11eee3ef261f316",
    "hash": "43be5c846b74ed08a00245505f26f0a95008d901b69d40d32f6818569d8b9484",
    "role": "student"
  },
  "user26": {
    "salt": "01e61d9a11c6fc6d152b3a1e36d5831e",
    "hash": "cf66e7be869062ed734a6124a31827c4b013798bbe02d97d00baaed99a254c7f",
    "role": "student"
  },
  "user27": {
    "salt": "1a06da925a57e3f56bb48f764cbe396a",
    "hash": "9ce0c173bb3a63bdda96e5b29c2129886e0ebabf488ccf60529de672c530ca10",
    "role": "student"
  },
  "user28": {
    "salt": "a2fddc2d6f92226d2f721bf4a48e9abd",
    "hash": "afc1c2944f0a1d5e06029864030fcceb79568727ab1910f817058763b44c5ce9",
    "role": "student"
  },
  "user29": {
    "salt": "e9dd44aca20d2735c50c732c5f04319d",
    "hash": "2dd1334afd1ab04477dfb6b3d93b60bdb5156b2b2b7fd7f18f69230444560b14",
    "role": "student"
  },
  "user30": {
    "salt": "0f16697e754ea0ca1c869415875466e2",
    "hash": "a4f027860dd1762e8b9d7550eeb32c30b1567717d506293772e790fb39bd87d3",
    "role": "student"
  },
  "cd01": {
    "salt": "d74d04ae3f797d4472af764f9f9a2664",
    "hash": "d0136e5770883a56de53ef5d0230476f950ef0ae6871313ae542ffe7bcc4eb5a",
    "role": "teacher"
  },
  "cd02": {
    "salt": "4c879293c1387e2082a2048b348d03c4",
    "hash": "e259a34f71b9b4777c1788ecbb5c10376d4ff57ee49b25ecd356511f102c3d46",
    "role": "teacher"
  },
  "cd03": {
    "salt": "fd0c39ddd0667f893eea7b397af6c977",
    "hash": "1fa3c0dd4ba7c5eab752a3adebcbcacba18f161fee6e0c5f824d373e47c4e11b",
    "role": "teacher"
  },
  "cd04": {
    "salt": "ac2537b25bdd420456f88c393c29f514",
    "hash": "0691fc9d25d7ae6994882e3b74e26dec85ff8246287ffb818dc1cf9c9199c54b",
    "role": "teacher"
  },
  "cd05": {
    "salt": "05d75ddea7d32ecd536af602253f4372",
    "hash": "84b946cad01b13c6b277e6f2bc8c65c54ca82055ae5fc22e9c966f596b558682",
    "role": "teacher"
  }
};
var ITERATIONS = 210000;
// Used for unknown usernames, so verification takes the same time.
var NO_ACCOUNT = { salt: '00'.repeat(16), hash: '00'.repeat(32) };
// Per-account saves written by game.js (accountKey); a reset from admin removes them.
var SAVE_KEYS = ['educool3.bossOfTheBlock.save.v2', 'educool3.bossOfTheBlock.progress.v1', 'educool3.bossOfTheBlock.world'];
var SESSION_KEY = 'educool3.littleFounder.user.v1';
var currentUser = null;
var busy = false;
var needsReload = false;
var errorKey = null;
var form = document.getElementById('loginForm');
var usernameInput = document.getElementById('loginUsername');
var passwordInput = document.getElementById('loginPassword');
var submit = document.getElementById('loginSubmit');
var error = document.getElementById('loginError');
var languageButtons = document.querySelectorAll('[data-login-lang]');

// Read on every start, so deletions and resets made in admin reach every device.
function loadAccounts() {
  return fetch('accounts.json?t=' + Date.now(), { cache: 'no-store' })
    .then(function (response) {
      if (!response.ok) throw new Error('HTTP ' + response.status);
      return response.json();
    })
    .then(function (data) {
      if (data && data.users && data.iterations) { ACCOUNTS = data.users; ITERATIONS = data.iterations; }
    })
    .catch(function () { /* Offline or opened from a file: keep the built-in list. */ });
}
var ready = loadAccounts();
function isAccount(username) {
  return Object.prototype.hasOwnProperty.call(ACCOUNTS, username);
}
// Progress reset requested from the admin/ page: applied once on each device.
function applyAdminReset(username) {
  var reset = ACCOUNTS[username].reset;
  var resetKey = 'educool3.littleFounder.reset.v1.' + username;
  try {
    if (reset && localStorage.getItem(resetKey) !== reset) {
      SAVE_KEYS.forEach(function (key) { localStorage.removeItem(key + '.' + username); });
      localStorage.setItem(resetKey, reset);
    }
  } catch (e) { /* storage blocked */ }
}
function bytes(hex) {
  return new Uint8Array(hex.match(/../g).map(function (pair) { return parseInt(pair, 16); }));
}
async function verify(username, password) {
  // Use the same work and error message for an unknown username.
  var account = isAccount(username) ? ACCOUNTS[username] : NO_ACCOUNT;
  var key = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits']);
  var result = await crypto.subtle.deriveBits({
    name: 'PBKDF2', salt: bytes(account.salt), iterations: ITERATIONS, hash: 'SHA-256'
  }, key, 256);
  var expected = bytes(account.hash);
  var difference = 0;
  new Uint8Array(result).forEach(function (value, i) { difference |= value ^ expected[i]; });
  return isAccount(username) && difference === 0;
}
window.AppAuth = Object.freeze({
  storageKey: function (key) {
    if (!currentUser) throw new Error('Sign in before accessing game saves.');
    return key + '.' + currentUser;
  }
});

function render() {
  applyStaticStrings();
  submit.textContent = t(needsReload ? 'auth.reload' : busy ? 'auth.checking' : 'auth.login');
  submit.disabled = busy;
  usernameInput.disabled = busy || needsReload;
  passwordInput.disabled = busy || needsReload;
  languageButtons.forEach(function (button) {
    button.classList.toggle('is-on', button.dataset.loginLang === LANG);
    button.setAttribute('aria-pressed', button.dataset.loginLang === LANG ? 'true' : 'false');
  });
  error.hidden = !errorKey;
  error.textContent = errorKey ? t(errorKey) : '';
}
function forgetSession() {
  try { sessionStorage.removeItem(SESSION_KEY); } catch (e) {}
}
async function enterGame(username) {
  currentUser = username;
  applyAdminReset(username);
  try {
    await new Promise(function (resolve, reject) {
      var script = document.createElement('script');
      script.src = 'game.js?v=20';
      script.onload = resolve;
      script.onerror = reject;
      document.body.appendChild(script);
    });
    if (!window.BOB) throw new Error('Game initialization failed.');
    try { sessionStorage.setItem(SESSION_KEY, username); } catch (e) { /* In-memory login still works. */ }
    passwordInput.value = '';
    passwordInput.type = 'password';
    document.getElementById('showPassword').checked = false;
    document.getElementById('accountUsername').textContent = username;
    document.getElementById('loginScreen').hidden = true;
    document.getElementById('gameApp').hidden = false;
    document.getElementById('standName').focus();
  } catch (e) {
    currentUser = null;
    forgetSession();
    errorKey = 'auth.loadError';
    needsReload = true;
  }
}
form.addEventListener('submit', async function (event) {
  event.preventDefault();
  if (needsReload) { window.location.reload(); return; }
  if (busy) return;
  busy = true;
  errorKey = null;
  // Username is forgiving; passwords retain exact case and whitespace.
  var username = usernameInput.value.trim().toLowerCase();
  var password = passwordInput.value;
  render();
  try {
    await ready;
    if (!window.crypto || !window.crypto.subtle) {
      errorKey = 'auth.unavailable';
    } else if (await verify(username, password)) {
      await enterGame(username);
    } else {
      errorKey = 'auth.invalid';
      passwordInput.value = '';
    }
  } catch (e) {
    errorKey = 'auth.unavailable';
  } finally {
    busy = false;
    render();
    if (errorKey && !needsReload) passwordInput.focus();
  }
});
document.getElementById('showPassword').addEventListener('change', function (event) {
  passwordInput.type = event.target.checked ? 'text' : 'password';
});
languageButtons.forEach(function (button) {
  button.addEventListener('click', function () { setLang(button.dataset.loginLang); render(); });
});
document.getElementById('logoutButton').addEventListener('click', function () {
  forgetSession();
  // Reload stops simulation timers and removes the previous user's in-memory state.
  window.location.reload();
});
// A history restoration must not resurrect a page after this tab signed out.
window.addEventListener('pageshow', function (event) {
  if (event.persisted) window.location.reload();
});

async function boot() {
  var remembered;
  await ready;
  try { remembered = sessionStorage.getItem(SESSION_KEY); } catch (e) {}
  if (remembered && isAccount(remembered)) {
    busy = true;
    render();
    await enterGame(remembered);
    busy = false;
  } else {
    forgetSession();
  }
  render();
}
boot();
})();
