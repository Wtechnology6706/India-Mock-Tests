/**
 * Anti-Bot, Anti-Spam & Anti-TempMail Security Shield
 * Protects registration endpoints against automated scrapers, temporary/disposable
 * email providers, Gmail dot-trick abuse, and random gibberish names.
 */

// 1. Comprehensive blocklist of known disposable, temporary and throwaway email domains
const DISPOSABLE_EMAIL_DOMAINS = new Set([
  // Popular temporary email services
  "10minutemail.com",
  "10minutemail.net",
  "10minutemail.org",
  "10minmail.com",
  "tempmail.com",
  "temp-mail.org",
  "temp-mail.io",
  "tempmail.net",
  "tempemail.co",
  "tempemail.net",
  "guerrillamail.com",
  "guerrillamail.net",
  "guerrillamail.biz",
  "guerrillamail.org",
  "guerrillamailblock.com",
  "sharklasers.com",
  "grr.la",
  "pokemail.net",
  "spam4.me",
  "mailinator.com",
  "mailinator2.com",
  "mailin8r.com",
  "yopmail.com",
  "yopmail.fr",
  "yopmail.net",
  "cool.fr.nf",
  "jetable.fr.nf",
  "nospam.ze.tc",
  "nomail.xl.cx",
  "mega.zik.dj",
  "speed.1s.fr",
  "courriel.fr.nf",
  "moncourrier.fr.nf",
  "monemail.fr.nf",
  "monmail.fr.nf",
  "trashmail.com",
  "trashmail.net",
  "trashmail.me",
  "trashmail.at",
  "trash-mail.at",
  "dispostable.com",
  "getairmail.com",
  "getairmail.cf",
  "mohmal.com",
  "mohmal.im",
  "mohmal.in",
  "emailondeck.com",
  "fakeinbox.com",
  "mytemp.email",
  "inboxkitten.com",
  "burnermail.io",
  "maildrop.cc",
  "crazymailing.com",
  "generator.email",
  "throwawaymail.com",
  "getnada.com",
  "abyssmail.com",
  "zillamail.com",
  "dropmail.me",
  "fakemailgenerator.com",
  "armyspy.com",
  "cuvox.de",
  "dayrep.com",
  "fleckens.hu",
  "gustr.com",
  "jourrapide.com",
  "rhyta.com",
  "superrito.com",
  "teleworm.us",
  "tinemail.com",
  "tmpmail.net",
  "tmpmail.org",
  "boun.cr",
  "byom.de",
  "chacuo.net",
  "clipmail.eu",
  "disposablemail.com",
  "discard.email",
  "discardmail.com",
  "dumpmail.de",
  "e4ward.com",
  "emailproxsy.com",
  "fakemail.net",
  "filzmail.com",
  "harakirimail.com",
  "incognitomail.org",
  "kasmail.com",
  "mailcatch.com",
  "mailexpire.com",
  "mailforspam.com",
  "mailmoat.com",
  "mailnesia.com",
  "mailnull.com",
  "mintemail.com",
  "mytrashmail.com",
  "netcourrier.com",
  "noclickemail.com",
  "no-spam.ws",
  "oneoffmail.com",
  "pookmail.com",
  "safetymail.info",
  "sendspamhere.com",
  "sogetthis.com",
  "spambox.us",
  "spamex.com",
  "spamgourmet.com",
  "spamhole.com",
  "spaml.de",
  "spammotel.com",
  "suremail.info",
  "tafmail.com",
  "tempinbox.com",
  "temporaryemail.net",
  "wegwerfmail.de",
  "wegwerfmail.net",
  "whyspam.me",
  "yep.it",
  "zippymail.info",
  "mytempemail.com",
  "trashinbox.com",
  "inboxclean.com",
  "mytrashmail.net",
  "fakemail.com",
]);

// In-memory sliding rate limiter per IP address
const ipRateLimitMap = new Map<string, { count: number; resetAt: number }>();

/**
 * Checks whether an email domain belongs to a disposable or temporary email provider.
 */
export function isDisposableEmail(email: string): boolean {
  if (!email || !email.includes("@")) return false;
  const domain = email.trim().split("@")[1]?.toLowerCase();
  if (!domain) return false;

  // Direct match in blocklist
  if (DISPOSABLE_EMAIL_DOMAINS.has(domain)) return true;

  // Subdomain match (e.g. mail.mailinator.com)
  for (const blocked of DISPOSABLE_EMAIL_DOMAINS) {
    if (domain.endsWith("." + blocked)) return true;
  }

  // Keywords in domain
  const suspiciousKeywords = ["tempmail", "disposable", "throwaway", "trashmail", "fakeinbox", "10minute", "mytemp"];
  for (const kw of suspiciousKeywords) {
    if (domain.includes(kw)) return true;
  }

  return false;
}

/**
 * Validates email structure and detects bot-generated patterns like:
 * - Excessive dots in Gmail/Googlemail (e.g., `f.ik.a.mo.q.s.c.9.00@gmail.com`)
 * - Consecutive dots (`..`)
 * - Bogus / placeholder domains
 */
export function validateEmailSecurity(email: string): { isValid: boolean; error?: string } {
  const trimmed = email.trim().toLowerCase();
  if (!trimmed || !trimmed.includes("@")) {
    return { isValid: false, error: "Please enter a valid email address." };
  }

  const parts = trimmed.split("@");
  if (parts.length !== 2) {
    return { isValid: false, error: "Invalid email format." };
  }

  const [localPart, domain] = parts;

  // 1. Check domain validity
  if (!domain.includes(".") || domain.length < 4) {
    return { isValid: false, error: "Invalid email domain." };
  }

  // 2. Reject disposable / temporary email services
  if (isDisposableEmail(trimmed)) {
    return {
      isValid: false,
      error: "Temporary or disposable email addresses are not permitted. Please use your permanent email (Gmail, Yahoo, Outlook, etc.).",
    };
  }

  // 3. Consecutive dots or leading/trailing dots in local part
  if (localPart.includes("..") || localPart.startsWith(".") || localPart.endsWith(".")) {
    return { isValid: false, error: "Invalid email format: dots cannot be consecutive or at the boundary." };
  }

  // 4. Gmail Dot-Spam Check:
  // Normal humans use at most 1 or 2 dots in their email (e.g. rahul.sharma@gmail.com).
  // Bot scripts generate emails like f.ik.a.mo.q.s.c.9.00@gmail.com (3+ dots)
  const isGoogleMail = domain === "gmail.com" || domain === "googlemail.com";
  const dotCount = (localPart.match(/\./g) || []).length;

  if (isGoogleMail && dotCount >= 3) {
    return {
      isValid: false,
      error: "Invalid email address: automated excessive dots detected. Please provide your standard email address without extra dots.",
    };
  }

  if (!isGoogleMail && dotCount >= 4) {
    return {
      isValid: false,
      error: "Invalid email address: excessive dots detected.",
    };
  }

  // 5. Length checks
  if (localPart.length < 3) {
    return { isValid: false, error: "Email username is too short." };
  }

  return { isValid: true };
}

/**
 * Normalizes Gmail addresses by stripping dots and plus aliases so the same user
 * cannot create multiple accounts with f.i.k.a@gmail.com vs fika@gmail.com vs fika+test@gmail.com.
 */
export function canonicalizeEmail(email: string): string {
  const trimmed = email.trim().toLowerCase();
  if (!trimmed.includes("@")) return trimmed;

  const [localPart, domain] = trimmed.split("@");
  if (domain === "gmail.com" || domain === "googlemail.com") {
    // Strip dots and plus-tag
    const noDots = localPart.replace(/\./g, "");
    const base = noDots.split("+")[0];
    return `${base}@gmail.com`;
  }

  return trimmed;
}

/**
 * Validates human display names and detects random consonant mash / bot strings
 * (e.g. `Txllgnu Fvsvqwhtlb`, `Grnlyhi Oxfjn`, `Acjjr Eweodjuwf`).
 */
export function validateDisplayName(name: string): { isValid: boolean; error?: string } {
  const trimmed = name.trim();

  if (!trimmed || trimmed.length < 2) {
    return { isValid: false, error: "Please enter your name (at least 2 characters)." };
  }

  if (trimmed.length > 50) {
    return { isValid: false, error: "Name is too long (maximum 50 characters)." };
  }

  // Reject names containing numbers or suspicious symbols
  if (/[0-9!@#$%^&*()_+={}\[\]:;"<>?\/\\|~`]/.test(trimmed)) {
    return { isValid: false, error: "Names cannot contain numbers or special characters." };
  }

  const words = trimmed.split(/\s+/);

  for (const word of words) {
    const cleanWord = word.toLowerCase().replace(/[^a-z]/g, "");
    if (cleanWord.length < 3) continue;

    // 1. Check for 5 or more consecutive consonants (e.g. "txllgn", "vsvqwh", "qwhtlb")
    // Real names (Hindi transliterations, English) rarely exceed 3-4 consonants (e.g. "str", "khr", "shw")
    const consonantMatch = cleanWord.match(/[^aeiouy]{5,}/g);
    if (consonantMatch) {
      // Check if it's not a known Sanskrit/Hindi pattern
      const isAllowedCluster = ["shresh", "dhr", "kshr"].some((cluster) => cleanWord.includes(cluster));
      if (!isAllowedCluster) {
        return {
          isValid: false,
          error: "Please enter a valid human name (e.g. Rahul Sharma). Random character combinations are not accepted.",
        };
      }
    }

    // 2. Check vowel ratio in words of length 4+
    // Words like "Fvsvqwhtlb" (1 vowel out of 10 letters = 10%) are pure random gibberish
    if (cleanWord.length >= 4) {
      const vowelCount = (cleanWord.match(/[aeiouy]/g) || []).length;
      const ratio = vowelCount / cleanWord.length;
      if (ratio < 0.16) {
        return {
          isValid: false,
          error: "Please enter a valid name. Unnatural letter sequences detected.",
        };
      }
    }

    // 3. Repeated identical letters (e.g. "aaabbb" or "zzzzz")
    if (/(.)\1{2,}/.test(cleanWord)) {
      return { isValid: false, error: "Name contains repetitive character sequences." };
    }

    // 4. Obvious keyboard smash sequences
    const keyboardPatterns = ["asdf", "qwer", "zxcv", "hjkl", "uiop"];
    if (keyboardPatterns.some((pattern) => cleanWord.includes(pattern))) {
      return { isValid: false, error: "Please enter your genuine full name." };
    }
  }

  return { isValid: true };
}

/**
 * IP rate limiter: allows at most 4 registration attempts per 30 minutes from a single IP.
 */
export function checkRegistrationRateLimit(ip: string): { allowed: boolean; retryAfterSeconds?: number } {
  const cleanIp = ip.trim() || "unknown";
  if (cleanIp === "unknown" || cleanIp === "127.0.0.1" || cleanIp === "::1") {
    return { allowed: true };
  }

  const now = Date.now();
  const windowMs = 30 * 60 * 1000; // 30 minutes
  const maxAttempts = 4;

  const current = ipRateLimitMap.get(cleanIp);
  if (!current || now > current.resetAt) {
    ipRateLimitMap.set(cleanIp, { count: 1, resetAt: now + windowMs });
    return { allowed: true };
  }

  if (current.count >= maxAttempts) {
    const retryAfter = Math.ceil((current.resetAt - now) / 1000);
    return { allowed: false, retryAfterSeconds: retryAfter };
  }

  current.count += 1;
  return { allowed: true };
}

export interface RegistrationSecurityParams {
  email: string;
  displayName: string;
  password?: string;
  honeypot?: string;
  clientTimestamp?: number;
  ip?: string;
}

/**
 * Master registration security validator.
 * Validates honeypot, speed trap, email syntax & disposable status,
 * Gmail dot-abuse, gibberish names, and IP rate limits in a single call.
 */
export function validateRegistrationSecurity(params: RegistrationSecurityParams): {
  isValid: boolean;
  error?: string;
} {
  // 1. Invisible Honeypot check (filled by bots, never by humans)
  if (params.honeypot && params.honeypot.trim().length > 0) {
    return { isValid: false, error: "Automated submission detected." };
  }

  // 2. Submission speed check: Humans take at least 1.2 seconds to fill the form
  if (params.clientTimestamp && typeof params.clientTimestamp === "number") {
    const elapsed = Date.now() - params.clientTimestamp;
    if (elapsed > 0 && elapsed < 1200) {
      return { isValid: false, error: "Form submitted too quickly. Please take your time to verify your information." };
    }
  }

  // 3. IP Rate Limit
  if (params.ip) {
    const rateCheck = checkRegistrationRateLimit(params.ip);
    if (!rateCheck.allowed) {
      return {
        isValid: false,
        error: `Too many registration attempts from your network. Please try again in ${Math.ceil(
          (rateCheck.retryAfterSeconds || 60) / 60
        )} minutes.`,
      };
    }
  }

  // 4. Display Name Validation
  const nameCheck = validateDisplayName(params.displayName);
  if (!nameCheck.isValid) {
    return { isValid: false, error: nameCheck.error };
  }

  // 5. Email Security Validation (Disposable domains + Gmail dot-trick detection)
  const emailCheck = validateEmailSecurity(params.email);
  if (!emailCheck.isValid) {
    return { isValid: false, error: emailCheck.error };
  }

  return { isValid: true };
}

/**
 * Heuristic detector for existing bot accounts (used by the Admin dashboard
 * to flag and delete dummy accounts like `Txllgnu Fvsvqwhtlb`).
 */
export function isBotAccount(user: { email: string; displayName: string }): boolean {
  // 1. Check if email is from disposable domain
  if (isDisposableEmail(user.email)) return true;

  // 2. Check if email has excessive dots in Gmail
  const parts = user.email.toLowerCase().split("@");
  if (parts.length === 2) {
    const [localPart, domain] = parts;
    if ((domain === "gmail.com" || domain === "googlemail.com") && (localPart.match(/\./g) || []).length >= 3) {
      return true;
    }
  }

  // 3. Check if display name is gibberish
  const nameCheck = validateDisplayName(user.displayName);
  if (!nameCheck.isValid) return true;

  return false;
}
