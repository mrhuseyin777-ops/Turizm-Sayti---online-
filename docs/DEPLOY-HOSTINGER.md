# BookingBazzar — Hostinger ilə yerləşdirmə

Hostinger hesabındakı digər layihələrə **toxunulmur**. Hər addım yalnız `bookingbazzar.com` domeninə və ya
ayrıca qovluğa/porta aiddir.

| Variant | Nə vaxt | Baza | Çətinlik |
|---|---|---|---|
| **A. Domen Hostinger-də, sayt Render-də** (tövsiyə) | Domen Hostinger-dən alınıb, plan istənilən | Render PostgreSQL (pulsuz) | Asan, 15 dəq |
| **B. Hostinger VPS** | VPS planı var | VPS-də PostgreSQL | Orta, server idarəsi sizdədir |
| C. Business/Cloud "Node.js app" | Yalnız sınaq üçün | Adətən yalnız MySQL var → fayl rejimi | Məhdud, tövsiyə olunmur |

---

## A. Domen Hostinger-də, sayt Render-də

1. Saytı Render-də Blueprint ilə yerləşdirin (README → "İnternetə yerləşdirmə (Render.com)").
2. Render → `bookingbazzar` servisi → **Settings → Custom Domains** → `bookingbazzar.com` və
   `www.bookingbazzar.com` əlavə edin. Render hər biri üçün DNS qeydini göstərir.
3. Hostinger hPanel → **Domains** → `bookingbazzar.com` → **DNS / Nameservers** → **DNS records**:
   - Domen Hostinger nameserver-lərindədirsə, qeydləri burada dəyişin.
   - Əsas domen (`@`): mövcud **A** qeydini (Hostinger parking IP-si) silin və ya dəyişin. Render-in göstərdiyi A qeydini yazın.
   - `www`: mövcud qeydi silin və Render-in göstərdiyi **CNAME** qeydini yazın (adətən `bookingbazzar.onrender.com`).
   - Eyni ad üçün iki A qeydi qalmasın, yoxsa sayt bəzən açılmaz.
   - E-poçt (MX) qeydlərinə toxunmayın.
4. Render-də "Verify" basın. HTTPS sertifikatı avtomatik verilir. DNS-in yayılması bir neçə dəqiqədən 24 saata qədər çəkə bilər.
5. Yoxlayın: `https://bookingbazzar.com/healthz` → `{"status":"ok"}`, `https://bookingbazzar.com/b2b` → giriş.

`render.yaml`-da `PUBLIC_BASE_URL=https://bookingbazzar.com` və `ALLOWED_ORIGINS` artıq təyin olunub.

---

## B. Hostinger VPS (Ubuntu 22.04/24.04)

VPS-də başqa saytlar varsa, onlar öz portlarında qalır. BookingBazzar ayrıca istifadəçi, qovluq, port (3100)
və nginx `server` bloku ilə işləyir.

### 1. Paketlər
```bash
sudo apt update
sudo apt install -y git nginx postgresql
# Node.js 22 (NodeSource və ya nvm). Yoxlama: node -v → v22.x
```

### 2. Ayrıca istifadəçi və kod
```bash
sudo adduser --system --group --home /opt/bookingbazzar bookingbazzar
sudo -u bookingbazzar git clone https://github.com/<owner>/<repo>.git /opt/bookingbazzar/app
cd /opt/bookingbazzar/app && sudo -u bookingbazzar npm ci --omit=dev
```

### 3. PostgreSQL
```bash
sudo -u postgres createuser bookingbazzar
sudo -u postgres createdb -O bookingbazzar bookingbazzar
sudo -u postgres psql -c "ALTER USER bookingbazzar PASSWORD '<güclü-parol>'"
```
Miqrasiyalar server açılanda avtomatik tətbiq olunur.

### 4. Env faylı — `/etc/bookingbazzar.env` (icazə `600`, sahibi root)
```ini
NODE_ENV=production
PORT=3100
HOST=127.0.0.1
TRUST_PROXY=1
PUBLIC_BASE_URL=https://bookingbazzar.com
ALLOWED_ORIGINS=https://bookingbazzar.com,https://www.bookingbazzar.com
DATABASE_URL=postgres://bookingbazzar:<güclü-parol>@127.0.0.1:5432/bookingbazzar
DATABASE_SSL=disable
IP_HASH_SECRET=<openssl rand -hex 32>
DATA_RETENTION_DAYS=180
B2B_ADMIN_USER=<admin-adı>
B2B_ADMIN_PASSWORD=<ən azı 12 simvol>
B2B_ADMIN_AGENCY=BookingBazzar
# TELEGRAM_BOT_TOKEN=...   TELEGRAM_ADMIN_CHAT_ID=...
```
Bu fayl repoya **düşmür**. Parolları heç yerə yapışdırmayın.

### 5. systemd — `/etc/systemd/system/bookingbazzar.service`
```ini
[Unit]
Description=BookingBazzar
After=network.target postgresql.service

[Service]
User=bookingbazzar
WorkingDirectory=/opt/bookingbazzar/app
EnvironmentFile=/etc/bookingbazzar.env
ExecStart=/usr/bin/node server.js
Restart=always
NoNewPrivileges=true
ProtectSystem=strict
ProtectHome=true
PrivateTmp=true

[Install]
WantedBy=multi-user.target
```
```bash
sudo systemctl daemon-reload && sudo systemctl enable --now bookingbazzar
curl -s http://127.0.0.1:3100/readyz
```

### 6. nginx — `/etc/nginx/sites-available/bookingbazzar`
```nginx
server {
    listen 80;
    server_name bookingbazzar.com www.bookingbazzar.com;
    client_max_body_size 2m;
    location / {
        proxy_pass http://127.0.0.1:3100;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header X-Request-Id $request_id;
    }
}
```
```bash
sudo ln -s /etc/nginx/sites-available/bookingbazzar /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d bookingbazzar.com -d www.bookingbazzar.com
```
Digər saytların nginx bloklarına toxunulmur. `nginx -t` xəta verirsə, reload etməyin.

### 7. DNS
hPanel → DNS: `@` A → VPS IP, `www` CNAME → `bookingbazzar.com`.

### 8. Yeniləmə və backup
```bash
cd /opt/bookingbazzar/app && sudo -u bookingbazzar git pull && sudo -u bookingbazzar npm ci --omit=dev && sudo systemctl restart bookingbazzar
```
Backup: `docs/OPERATIONS.md` §4 (`pg_dump` + cron). Firewall: `ufw allow OpenSSH && ufw allow 'Nginx Full' && ufw enable`.
Port 3100 xaricə açılmır, çünki `HOST=127.0.0.1`.

---

## C. Business/Cloud planında "Node.js app"

Mümkündür, amma bu planlarda adətən PostgreSQL yoxdur. Sayt fayl rejimində işləyir: müraciətlər, sessiyalar
və agentlik ayarları disk faylında saxlanılır. Real müştərilər üçün A və ya B variantı tövsiyə olunur.
