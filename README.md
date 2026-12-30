# Romance Curitiba Website

Landing page in Portuguese that invites people to become resellers of the Romance clothing brand, with a separate page for referrals. It presents the product lines, how to start, testimonials and questions, and leads to WhatsApp or a scheduling form.

![Home page](docs/home.jpg)

## Stack

HTML, CSS and JavaScript, with no build step. Scheduling uses Cal.com.

## Run it

```bash
git clone https://github.com/Woschbrayan/Romance-Site.git
cd Romance-Site
python3 -m http.server 8000
```

Open http://localhost:8000.

## Structure

| Path | Contents |
|---|---|
| `index.html` | Landing page |
| `indicacao.html` | Referral page |
| `indicacao/` | Redirect that keeps the short address working |
| `assets/` | Pictures and icons |

## Tests

```bash
node --test
```

The test checks that every local link, picture, script and stylesheet file used by the pages exists. It needs Node.js 22 and no packages. CI runs it on every pull request.
