import { PageHero } from "@/components/page-hero";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Datenschutzerklärung",
  description: `Datenschutzerklärung der ${site.name} in ${site.address.city}.`,
  path: "/datenschutz",
  noindex: true,
});

/*
 * Grundlage ist die Datenschutzerklärung der bisherigen Website
 * (Stand 15. Juli 2025, abgerufen am 07.12.2026). Aufbau und Text sind
 * übernommen; geändert sind nur Angaben, die technisch nicht mehr stimmten:
 * Hosting (Vercel), Formular per E-Mail-Programm, WhatsApp, keine Cookies,
 * Schriftarten und Bildquellen. Rechtliche Prüfung steht noch aus.
 */
export default function DatenschutzPage() {
  return (
    <>
      <PageHero label="Rechtliches" title="Datenschutzerklärung" />

      <section className="bg-paper">
        <div className="container-site border-t border-line pt-10 pb-14 lg:pb-20">
          <div className="prose-legal max-w-3xl">
            <p>Stand: 7. Dezember 2026</p>

            <h2>1. Verantwortlicher</h2>
            <address>
              {site.name}
              <br />
              Inhaber: {site.owner}
              <br />
              {site.address.street}
              <br />
              {site.address.postalCode} {site.address.city}
              <br />
              Telefon: <a href={site.phone.href}>{site.phone.international}</a>
              <br />
              E-Mail: <a href={site.email.href}>{site.email.display}</a>
            </address>

            <h2>2. Allgemeines zur Datenverarbeitung</h2>
            <p>
              Der Schutz Ihrer personenbezogenen Daten ist uns ein wichtiges Anliegen. Wir verarbeiten Ihre Daten
              ausschließlich im Einklang mit der Datenschutz-Grundverordnung (DSGVO) und dem Bundesdatenschutzgesetz
              (BDSG-neu).
            </p>
            <ul>
              <li>Weitergabe personenbezogener Daten nur, soweit in dieser Erklärung beschrieben</li>
              <li>SSL-Verschlüsselung aktiv</li>
              <li>Keine Registrierung erforderlich</li>
              <li>Datenverarbeitung erfolgt ausschließlich zweckgebunden</li>
            </ul>

            <h2>3. Erhebung personenbezogener Daten</h2>
            <h3>a) Beim Besuch der Website</h3>
            <p>
              Beim Aufruf unserer Website werden automatisch folgende Informationen durch den Webserver erfasst und
              temporär in sogenannten Server-Logfiles gespeichert:
            </p>
            <ul>
              <li>IP-Adresse des anfragenden Endgeräts</li>
              <li>Datum und Uhrzeit des Zugriffs</li>
              <li>Angeforderte Seiten/Dateien (URL)</li>
              <li>Browsertyp und -version</li>
              <li>Betriebssystem</li>
              <li>Referrer-URL (verweisende Website)</li>
            </ul>
            <p>
              Zweck der Verarbeitung: Sicherstellung der Systemstabilität, technischer Sicherheit und Optimierung der
              Website
            </p>
            <p>Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse)</p>
            <p>
              Hosting: Die Website wird bei Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, USA, gehostet.
              Dabei können die genannten Daten in die USA übermittelt werden. Vercel ist nach eigenen Angaben unter dem
              EU-U.S. Data Privacy Framework zertifiziert. Weitere Informationen:{" "}
              <a href="https://vercel.com/legal/privacy-notice" target="_blank" rel="noopener noreferrer">
                https://vercel.com/legal/privacy-notice
              </a>
            </p>
            <p>
              Speicherdauer: Die Server-Logdaten werden nur so lange gespeichert, wie es für die genannten Zwecke
              erforderlich ist.
            </p>

            <h3>b) Kontaktformular</h3>
            <p>Wenn Sie uns über das Kontaktformular kontaktieren, verarbeiten wir folgende Angaben:</p>
            <ul>
              <li>Name</li>
              <li>E-Mail-Adresse</li>
              <li>Telefonnummer (optional)</li>
              <li>Ihre Nachricht</li>
            </ul>
            <p>
              Das Formular öffnet Ihr eigenes E-Mail-Programm mit einer vorbereiteten Nachricht. Ihre Angaben werden
              nicht auf der Website gespeichert. Sie erreichen uns erst, wenn Sie die E-Mail selbst absenden.
            </p>
            <p>Zweck: Bearbeitung Ihrer Anfrage und ggf. Vorbereitung eines Angebots</p>
            <p>Rechtsgrundlage:</p>
            <ul>
              <li>Art. 6 Abs. 1 lit. a DSGVO (Einwilligung)</li>
              <li>Art. 6 Abs. 1 lit. b DSGVO (vorvertragliche Maßnahmen)</li>
            </ul>
            <p>Hinweis: Die übermittelten Daten werden nach Zweckerfüllung oder auf Anfrage gelöscht.</p>
            <p>Widerruf: Sie können Ihre Einwilligung jederzeit mit Wirkung für die Zukunft widerrufen.</p>
            <p>
              Hinweis zur Einwilligung: Vor dem Absenden des Formulars bestätigen Sie eine Checkbox mit folgendem Text:
              „Ich habe die Datenschutzerklärung gelesen und willige in die Verarbeitung meiner Angaben zur Bearbeitung
              der Anfrage ein.“
            </p>

            <h3>c) Kontakt per Telefon, E-Mail und WhatsApp</h3>
            <p>
              Wenn Sie uns anrufen oder uns per E-Mail oder WhatsApp schreiben, verarbeiten wir Ihre Kontaktdaten und den
              Inhalt Ihrer Anfrage zu denselben Zwecken (Art. 6 Abs. 1 lit. b DSGVO). Unser E-Mail-Postfach wird bei
              Yahoo geführt.
            </p>
            <p>
              Der WhatsApp-Link auf dieser Website ist ein einfacher Link. Erst wenn Sie ihn anklicken, werden Daten an
              WhatsApp übertragen. Anbieter für Nutzer in der EU ist die WhatsApp Ireland Limited. Weitere Informationen:{" "}
              <a href="https://www.whatsapp.com/legal/privacy-policy-eea" target="_blank" rel="noopener noreferrer">
                https://www.whatsapp.com/legal/privacy-policy-eea
              </a>
            </p>

            <h2>4. Verwendung von Cookies</h2>
            <p>Unsere Website verwendet keine Cookies und keine Analyse- oder Tracking-Dienste.</p>

            <h2>5. Schriftarten (Fonts)</h2>
            <p>
              Wir verwenden die Schriftarten „Inter“, „Instrument Serif“ und „Great Vibes“ zur Gestaltung unserer
              Website.
            </p>
            <p>
              Lokal eingebunden: Die Schriftarten werden zusammen mit der Website ausgeliefert, sodass keine Verbindung
              zu Drittanbietern (z. B. Google Fonts) hergestellt wird.
            </p>
            <p>Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an einer einheitlichen Darstellung)</p>

            <h2>6. Bildquellen</h2>
            <p>Auf dieser Website verwenden wir unter anderem Bilder von:</p>
            <ul>
              <li>unsplash.com (Unsplash-Lizenz)</li>
              <li>pexels.com (Pexels-Lizenz)</li>
            </ul>

            <h2>7. Speicherdauer</h2>
            <p>
              Personenbezogene Daten werden nur so lange gespeichert, wie es für die jeweiligen Zwecke erforderlich oder
              gesetzlich vorgeschrieben ist. Nach Zweckwegfall oder Fristablauf erfolgt die Löschung automatisch oder
              manuell.
            </p>

            <h2>8. Ihre Rechte</h2>
            <p>Sie haben nach der DSGVO folgende Rechte:</p>
            <ul>
              <li>Auskunft über Ihre gespeicherten Daten (Art. 15 DSGVO)</li>
              <li>Berichtigung unrichtiger Daten (Art. 16 DSGVO)</li>
              <li>Löschung Ihrer Daten (Art. 17 DSGVO)</li>
              <li>Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
              <li>Datenübertragbarkeit (Art. 20 DSGVO)</li>
              <li>Widerspruch gegen die Verarbeitung (Art. 21 DSGVO)</li>
            </ul>
            <p>Zur Wahrnehmung Ihrer Rechte genügt eine formlose Mitteilung an die oben genannte Kontaktadresse.</p>

            <h3>Beschwerderecht</h3>
            <p>
              Zuständige Aufsichtsbehörde:
              <br />
              Die Landesbeauftragte für den Datenschutz und für das Recht auf Akteneinsicht Brandenburg
              <br />
              Website:{" "}
              <a href="https://www.lda.brandenburg.de" target="_blank" rel="noopener noreferrer">
                https://www.lda.brandenburg.de
              </a>
            </p>

            <h2>9. Änderungen dieser Datenschutzerklärung</h2>
            <p>
              Wir behalten uns vor, diese Datenschutzerklärung bei technischen, rechtlichen oder organisatorischen
              Änderungen anzupassen. Die jeweils aktuelle Version finden Sie stets auf unserer Website.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
