# Docker Neovim Development Environment

En minimalistisk utvecklingsmiljö med Docker som ger dig din vanliga Neovim-config i en isolerad container för Node.js/TypeScript utveckling.

## Vad det här är

- **Alpine Linux container** med Node.js och din Neovim-konfiguration
- **Din egen nvim config** monterad från Mac till container
- **Projektfiler delas** mellan Mac och container
- **Plugin-data separerat** för att undvika arkitektur-konflikter (ARM64 vs x86-64)

## Snabbstart

```bash
# Klona eller kopiera alla filer till ditt projekt
# Starta miljön
docker-compose up -d --build

# Gå in i containern
docker-compose exec dev sh

# Första gången: installera Node.js dependencies
npm install

# Starta utvecklingsserver
npm run dev

# Öppna Neovim (i ny terminal)
docker-compose exec dev nvim .
```

## Fil struktur

```
ditt-projekt/
├── docker-compose.yml    # Docker konfiguration
├── Dockerfile           # Container definition
├── .dockerignore        # Filer att exkludera
├── package.json         # Node.js dependencies
├── tsconfig.json        # TypeScript konfiguration
├── src/
│   └── index.ts         # Exempel app
└── README.md           # Den här filen
```

## Docker kommandon

```bash
# Starta containern
docker-compose up -d --build

# Stoppa containern
docker-compose down

# Gå in i containern
docker-compose exec dev sh

# Se containerloggar
docker-compose logs -f dev

# Kontrollera status
docker-compose ps

# Rensa allt (container + volumes)
docker-compose down -v
```

## Utvecklingsworkflow

### Alternativ 1: Två terminaler

```bash
# Terminal 1: Utvecklingsserver
docker-compose exec dev sh
npm run dev

# Terminal 2: Neovim
docker-compose exec dev nvim .
```

### Alternativ 2: Terminal i Neovim

```bash
# Öppna nvim
docker-compose exec dev nvim .

# I Neovim, öppna terminal:
:terminal
# eller använd ditt vanliga terminal-kommando
```

## Vad som monteras

| Mac sökväg       | Container sökväg     | Beskrivning                             |
| ---------------- | -------------------- | --------------------------------------- |
| `./`             | `/workspace`         | Hela projektet (kod, package.json, osv) |
| `~/.config/nvim` | `/root/.config/nvim` | Din Neovim konfiguration                |

**Observera:** `~/.local/share/nvim` (plugin-data) monteras INTE för att undvika arkitektur-konflikter mellan Mac (ARM64) och vissa Docker images.

## Första gången du använder Neovim

Din Neovim config laddas normalt, men plugins måste installeras i containern:

```bash
# Öppna nvim
nvim .

# Om Lazy.nvim frågar om installation, tryck 'y'
# Eller installera manuellt:
:Lazy install

# Vänta tills allt är installerat, sedan starta om nvim
```

## Filer som sparas vs försvinner

### Sparas på Mac (permanent)

- Allt i projektkatalogen (`/workspace`)
- Kod du skriver
- `node_modules/` efter `npm install`
- Nya filer du skapar i projektet

### Försvinner när container stoppas

- Neovim plugins (installeras på nytt första gången)
- Filer skapade utanför `/workspace`
- Temporära filer i `/tmp`, `/root`, osv

## Installerade verktyg i containern

- **Node.js 20** + npm
- **Neovim** (nyare version än system default)
- **TypeScript** + tsx (för hot reload)
- **ESLint** + Prettier (globalt installerade)
- **ripgrep**, **fd**, **fzf** (för Neovim plugins)
- **Git** (förkonfigurerat)

## Portar

- **3000**: Standard för utvecklingsserver
- **8000, 5000**: Alternativa portar om du behöver

Åtkomst från Mac: `http://localhost:3000`

## Felsökning

### Container startar inte

```bash
# Kontrollera logs
docker-compose logs dev

# Força rebuild
docker-compose down
docker-compose up -d --build --force-recreate
```

### Neovim plugins fungerar inte

```bash
# Installera plugins manuellt
docker-compose exec dev nvim -c ":Lazy install" -c ":qa"

# Eller öppna nvim och installera interaktivt
docker-compose exec dev nvim .
```

### Permission errors

```bash
# Ändra ägarskap i containern (sällan nödvändigt)
docker-compose exec dev chown -R root:root /workspace
```

### TypeScript Language Server fungerar inte

```bash
# Kontrollera att typescript-language-server är installerat
docker-compose exec dev npm list -g typescript-language-server

# Installera om det saknas
docker-compose exec dev npm install -g typescript-language-server

# Starta om LSP i Neovim
:LspRestart
```

## Anpassa miljön

### Andra verktyg

Lägg till i `Dockerfile`:

```dockerfile
RUN apk add --no-cache python3 py3-pip
```

### Andra Node.js verktyg

Lägg till i `Dockerfile`:

```dockerfile
RUN npm install -g nodemon jest
```

### Andra portar

Lägg till i `docker-compose.yml`:

```yaml
ports:
  - "3000:3000"
  - "8080:8080" # ny port
```

## Varför denna setup?

- **Isolerad miljö**: Inget krångel med lokala Node.js versioner
- **Konsistent**: Fungerar likadant överallt
- **Ren Mac**: Inga globala paket installerade lokalt
- **Din vanliga workflow**: Samma Neovim config som du är van vid
- **Snabb**: Alpine Linux är liten och snabb att starta

## Stäng av miljön

```bash
# Stoppa container (behåller data)
docker-compose down

# Stoppa och rensa allt (tar bort plugin data)
docker-compose down -v
```

Container-data försvinner, men alla dina projektfiler behålls på Mac:en.
