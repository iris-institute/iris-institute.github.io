const api = "https://iris-cafe-letter.iris-deploy.workers.dev";
const form = document.querySelector("#signup");
const button = form.querySelector("button");
const email = form.querySelector("#email");
const consent = form.querySelector("#consent");
const statusText = document.querySelector("#status");
const confirmation = document.querySelector("#verification");
let token = "";
let sending = false;

function updateButton() {
  button.disabled = sending || !token || !consent.checked;
}

consent.addEventListener("change", updateButton);
window.addEventListener("pageshow", updateButton);

function setToken(value) {
  token = value;
  updateButton();
}

function showVerification(sitekey) {
  const script = document.createElement("script");
  script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
  script.onerror = () => {
    statusText.textContent = "本人確認を読み込めませんでした。ページを再読み込みしてください。";
  };
  script.onload = () => {
    window.turnstile.render(confirmation, {
      sitekey,
      size: confirmation.clientWidth < 300 ? "compact" : "flexible",
      callback(value) {
        setToken(value);
      },
      "expired-callback"() {
        setToken("");
        window.turnstile.reset();
      },
      "error-callback"() {
        setToken("");
        statusText.textContent = "確認に失敗しました。ページを再読み込みしてください。";
      }
    });
  };
  document.head.append(script);
}

async function configure() {
  try {
    const response = await fetch(api + "/config", { cache: "no-store", signal: AbortSignal.timeout(12000) });
    if (!response.ok) throw new Error("config");
    const config = await response.json();
    if (config?.enabled === false) {
      statusText.textContent = "現在、登録受付を一時停止しています。";
      return;
    }
    if (config?.enabled !== true || typeof config.sitekey !== "string" || !config.sitekey.trim()) throw new Error("config");
    email.disabled = consent.disabled = false;
    showVerification(config.sitekey);
  } catch {
    statusText.textContent = "登録フォームを読み込めませんでした。ページを再読み込みしてください。";
  }
}

form.addEventListener("submit", async event => {
  event.preventDefault();
  if (sending || !token || !consent.checked || !form.reportValidity()) return;
  sending = true;
  button.disabled = email.disabled = consent.disabled = true;
  statusText.textContent = "登録しています。";
  try {
    const response = await fetch(api + "/subscribe", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: email.value.trim(), consent: consent.checked, token }),
      signal: AbortSignal.timeout(25000)
    });
    const result = await response.json();
    if (response.ok && result.ok === true) {
      form.hidden = true;
      statusText.textContent = "ご登録ありがとうございます。初回メールの「無料冊子を読む」から特典をお受け取りください。メールが見当たらない場合は、迷惑メールフォルダもご確認ください。";
      statusText.focus();
      return;
    }
    statusText.textContent = result.error || "登録できませんでした。時間をおいてお試しください。";
  } catch {
    statusText.textContent = "登録結果を確認できませんでした。受信箱をご確認のうえ、時間をおいてお試しください。";
  }
  email.disabled = consent.disabled = sending = false;
  setToken("");
  window.turnstile.reset();
});

configure();

document.querySelector('.floating-gift a').addEventListener('click', event => {
  event.preventDefault();
  form.scrollIntoView({block: 'start'});
  (email.disabled ? form : email).focus({preventScroll: true});
});
