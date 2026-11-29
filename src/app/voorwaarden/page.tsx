import Link from "next/link";
export const metadata = { title: "Algemene Voorwaarden — Lifegix" };

export default function VoorwaardenPage() {
  return (
    <main className="min-h-screen bg-[#0a0a0f] text-[#ededed] px-6 py-20">
      <div className="max-w-3xl mx-auto">
        <Link href="/" className="text-violet-400 text-sm hover:underline">← Terug naar home</Link>
        <h1 className="text-4xl font-bold mt-6 mb-2">Algemene Voorwaarden</h1>
        <p className="text-white/40 text-sm mb-12">Lifegix · KvK 98120336 · Warnsveld · Versie juni 2026</p>

        <section className="space-y-10 text-white/70 leading-relaxed">

          <div>
            <h2 className="text-xl font-semibold text-white mb-3">1. Definities</h2>
            <ul className="list-disc list-inside space-y-1">
              <li><strong className="text-white">Lifegix</strong>: de eenmanszaak van Hanibal, KvK 98120336, gevestigd in Warnsveld.</li>
              <li><strong className="text-white">Opdrachtgever</strong>: de natuurlijke of rechtspersoon die een dienst afneemt bij Lifegix.</li>
              <li><strong className="text-white">Overeenkomst</strong>: de afspraak tussen Lifegix en opdrachtgever over te leveren diensten.</li>
              <li><strong className="text-white">Abonnement</strong>: de maandelijks terugkerende dienstverlening (hosting, onderhoud, AI-agent) waarvoor automatisch wordt geïncasseerd.</li>
              <li><strong className="text-white">Eenmalige vergoeding</strong>: het bedrag dat bij aanvang eenmalig wordt betaald voor de bouw van de website of het opzetten van de AI-agent.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white mb-3">2. Toepasselijkheid</h2>
            <p>Deze voorwaarden zijn van toepassing op alle offertes, opdrachten en overeenkomsten tussen Lifegix en opdrachtgever. Afwijkingen zijn alleen geldig als ze schriftelijk zijn overeengekomen.</p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white mb-3">3. Offertes en totstandkoming</h2>
            <p>Offertes zijn vrijblijvend en geldig voor 7 dagen na dagtekening. Een overeenkomst komt tot stand op het moment dat de opdrachtgever de offerte accepteert of een betaling verricht via lifegix.nl.</p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white mb-3">4. Uitvoering van de opdracht</h2>
            <p>Lifegix voert opdrachten naar beste inzicht en vermogen uit. Lifegix heeft een inspanningsverplichting, geen resultaatverplichting, tenzij uitdrukkelijk schriftelijk anders overeengekomen.</p>
            <p className="mt-2">De opdrachtgever is verplicht tijdig alle informatie en materialen te leveren die noodzakelijk zijn voor de uitvoering.</p>
            <p className="mt-2">Lifegix levert de website of AI-agent op nadat de eenmalige vergoeding volledig is ontvangen.</p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white mb-3">5. Betaling</h2>
            <p>De eenmalige opdrachtprijs wordt vooraf voldaan via het betaalportaal op lifegix.nl. De dienstverlening start na ontvangst van deze betaling.</p>
            <p className="mt-2">Lifegix is vrijgesteld van BTW op grond van de Kleineondernemersregeling (KOR). Op facturen wordt geen BTW vermeld.</p>
            <p className="mt-2">Bij niet-betaling of betalingsweigering is Lifegix gerechtigd de opdracht niet te starten of de dienstverlening op te schorten.</p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white mb-3">5a. Maandelijks abonnement en SEPA-incasso</h2>
            <p>Voor diensten met een maandelijks abonnement (hosting, onderhoud, AI-agent) machtigt de opdrachtgever Lifegix om via Mollie N.V. het verschuldigde bedrag automatisch af te schrijven van de opgegeven bankrekening (SEPA Direct Debit).</p>
            <p className="mt-2">Het maandelijks abonnement gaat in <strong className="text-white">1 maand na oplevering</strong> van de website of AI-agent aan de opdrachtgever — niet vanaf de startdatum van het bouwproces. De eerste incasso vindt plaats 1 maand na de opleverdatum.</p>
            <p className="mt-2">De opdrachtgever geeft bij het plaatsen van de bestelling een SEPA-machtiging af door zijn IBAN-rekeningnummer op te geven. Door akkoord te gaan met deze voorwaarden en de bestelling te voltooien, stemt de opdrachtgever in met de automatische maandelijkse incasso.</p>
            <p className="mt-2">De opdrachtgever heeft het recht om een afschrijving binnen <strong className="text-white">8 weken</strong> na incasso te laten terugboeken, conform de SEPA-regels. Dit laat de betalingsverplichting onverlet.</p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white mb-3">5b. Mislukte of uitblijvende betaling</h2>
            <p>Indien een automatische incasso mislukt (onvoldoende saldo, geblokkeerde rekening of anderszins), ontvangt de opdrachtgever hiervan per e-mail bericht.</p>
            <ul className="list-disc list-inside space-y-2 mt-3">
              <li><strong className="text-white">1e mislukte incasso:</strong> De opdrachtgever ontvangt een herinneringsmail en heeft 7 dagen de tijd om de betaling alsnog te voldoen.</li>
              <li><strong className="text-white">2e mislukte incasso of geen betaling na herinnering:</strong> Lifegix is gerechtigd de dienstverlening per direct op te schorten. De website wordt offline gehaald en/of de AI-agent wordt gedeactiveerd totdat de verschuldigde bedragen zijn voldaan.</li>
              <li><strong className="text-white">Na 30 dagen niet-betaling:</strong> Lifegix is gerechtigd de overeenkomst per direct te ontbinden. De opdrachtgever blijft de openstaande bedragen verschuldigd. Lifegix kan een incassobureau inschakelen; de kosten hiervan zijn voor rekening van de opdrachtgever.</li>
            </ul>
            <p className="mt-3">Opschorting of ontbinding wegens wanbetaling geeft de opdrachtgever geen recht op terugbetaling van reeds betaalde bedragen.</p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white mb-3">6. Opzegging en beëindiging</h2>
            <p>Het maandelijkse abonnement kan op elk moment worden opgezegd, via je account op lifegix.nl (Inloggen, met het e-mailadres van de bestelling) of schriftelijk via <a href="mailto:hanibal@lifegix.nl" className="text-violet-400 hover:underline">hanibal@lifegix.nl</a>. Bij opzegging eindigt het abonnement aan het einde van de lopende betalingsperiode, dus aan het einde van de maand die de opdrachtgever al heeft betaald. Daarna wordt er niet meer geïncasseerd.</p>
            <p className="mt-2">Tot het einde van die periode blijft de website online en kan de opdrachtgever aanpassingen vragen (zie 7b). Reeds geïncasseerde bedragen worden niet terugbetaald. Er is geen opzegtermijn buiten de lopende betalingsperiode.</p>
            <p className="mt-2">Er geldt geen minimale contractduur, tenzij schriftelijk anders overeengekomen.</p>
            <p className="mt-2">Na afloop van die periode wordt de hosting beëindigd, tenzij de opdrachtgever de website elders onderbrengt. Lifegix verstrekt op verzoek de bronbestanden.</p>
            <p className="mt-2">De eenmalige vergoeding voor de bouw van de website of AI-agent wordt niet terugbetaald bij opzegging.</p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white mb-3">7. Intellectueel eigendom en eigendomsoverdracht</h2>
            <p>Na volledige betaling van de eenmalige vergoeding draagt Lifegix het intellectueel eigendom van het geleverde werk (ontwerp, broncode en inhoud) over aan de opdrachtgever. Zolang er een openstaande betalingsverplichting bestaat, behoudt Lifegix het eigendomsrecht.</p>
            <p className="mt-2">De overdracht omvat:</p>
            <ul className="list-disc list-inside space-y-1 mt-2">
              <li>Het <strong className="text-white">ontwerp en de broncode</strong> van de website of webapp.</li>
              <li>De <strong className="text-white">inhoud</strong> (teksten, afbeeldingen) die Lifegix in opdracht heeft gemaakt.</li>
            </ul>
            <p className="mt-2">De overdracht omvat <strong className="text-white">niet</strong>:</p>
            <ul className="list-disc list-inside space-y-1 mt-2">
              <li>Herbruikbare frameworks, bibliotheken en open-source componenten die Lifegix ook voor andere projecten gebruikt.</li>
              <li>Licenties van derden (hosting, domeinnaam, API-diensten) — deze lopen op naam van de opdrachtgever of worden apart geregeld.</li>
            </ul>
            <p className="mt-2">Lifegix verstrekt op verzoek de <strong className="text-white">volledige broncode</strong> na volledige betaling. Bij een lopend abonnement kan de opdrachtgever de broncode op elk moment opvragen.</p>
            <p className="mt-2">Lifegix behoudt het recht om het werk te vermelden als referentie in zijn portfolio, tenzij de opdrachtgever hier schriftelijk bezwaar tegen maakt.</p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white mb-3">7a. Domeinnaam en hosting</h2>
            <p>De <strong className="text-white">domeinnaam</strong> wordt bij voorkeur geregistreerd op naam van de opdrachtgever. Lifegix kan hierbij ondersteunen, maar de opdrachtgever is zelf eigenaar en verantwoordelijk voor verlenging.</p>
            <p className="mt-2">Zolang de opdrachtgever een actief abonnement heeft, verzorgt Lifegix de <strong className="text-white">hosting</strong> van de website. Na opzegging van het abonnement kan de opdrachtgever de website zelf elders hosten met de verstrekte broncode.</p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white mb-3">7b. Oplevering en aanpassingen</h2>
            <p>Tijdens de bouw past Lifegix de website aan op basis van de feedback van de opdrachtgever, totdat de opdrachtgever tevreden is. De website gaat niet live zonder goedkeuring van de opdrachtgever.</p>
            <p className="mt-2">Zolang het maandabonnement loopt, kan de opdrachtgever op elk moment gebreken melden en aanpassingen vragen. Gebreken worden kosteloos hersteld. Aanpassingen worden kosteloos uitgevoerd zolang ze binnen het gekozen pakket vallen (bijvoorbeeld het aantal pagina&apos;s en de functies van dat pakket). Dit recht geldt ook na opzegging, tot het einde van de maand waarvoor de opdrachtgever heeft betaald.</p>
            <p className="mt-2">Wijzigingen buiten het gekozen pakket gelden als meerwerk en worden vooraf met een prijsopgave voorgelegd.</p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white mb-3">7c. Maatwerk en webapplicaties</h2>
            <p>Voor maatwerk-projecten (webapplicaties, platforms, complexe functionaliteit) gelden aanvullend:</p>
            <ul className="list-disc list-inside space-y-2 mt-2">
              <li><strong className="text-white">Offerte op maat:</strong> Lifegix stelt een projectplan en offerte op waarin de scope, functies, planning en prijs zijn vastgelegd.</li>
              <li><strong className="text-white">Gefaseerde betaling:</strong> Tenzij anders overeengekomen, wordt 50% vooraf betaald en 50% bij oplevering.</li>
              <li><strong className="text-white">Scopewijzigingen:</strong> Wijzigingen of uitbreidingen buiten de overeengekomen scope worden schriftelijk bevestigd met een aangepaste prijs en planning.</li>
              <li><strong className="text-white">Testperiode:</strong> Na oplevering ontvangt de opdrachtgever een testperiode van 14 dagen om bugs te melden. Bugs worden kosteloos opgelost; nieuwe functies vallen onder meerwerk.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white mb-3">8. Aansprakelijkheid</h2>
            <p>De aansprakelijkheid van Lifegix is beperkt tot het bedrag dat de opdrachtgever heeft betaald voor de betreffende opdracht in de 3 maanden voorafgaand aan de schadeveroorzakende gebeurtenis.</p>
            <p className="mt-2">Lifegix is niet aansprakelijk voor indirecte schade, gevolgschade, gederfde winst, gemiste omzet of reputatieschade.</p>
            <p className="mt-2">Lifegix is niet verantwoordelijk voor schade als gevolg van onjuiste of onvolledige informatie verstrekt door de opdrachtgever, storingen bij derden (Vercel, Mollie, Moneybird), of overmacht.</p>
            <p className="mt-2">De opdrachtgever is zelf verantwoordelijk voor het naleven van wet- en regelgeving met betrekking tot zijn eigen website en bedrijfsvoering.</p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white mb-3">9. Geheimhouding</h2>
            <p>Beide partijen behandelen vertrouwelijke informatie van de andere partij als strikt vertrouwelijk. Lifegix zal de gegevens van de opdrachtgever niet delen met derden, tenzij dit noodzakelijk is voor de uitvoering van de overeenkomst (zoals Mollie voor betalingen, Moneybird voor facturatie).</p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white mb-3">10. Wijzigingen voorwaarden</h2>
            <p>Lifegix behoudt zich het recht voor deze voorwaarden te wijzigen. Wijzigingen worden minimaal <strong className="text-white">30 dagen</strong> van tevoren per e-mail aangekondigd. Bij bezwaar heeft de opdrachtgever het recht de overeenkomst te beëindigen voor de datum van inwerkingtreding.</p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white mb-3">11. Toepasselijk recht en geschillen</h2>
            <p>Op alle overeenkomsten is <strong className="text-white">Nederlands recht</strong> van toepassing. Geschillen worden bij voorkeur in onderling overleg opgelost. Indien dat niet lukt, worden geschillen voorgelegd aan de bevoegde rechter in het arrondissement Gelderland.</p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white mb-3">12. Contact</h2>
            <p>Lifegix · Warnsveld · KvK 98120336<br />
            <a href="mailto:hanibal@lifegix.nl" className="text-violet-400 hover:underline">hanibal@lifegix.nl</a> · <a href="tel:+31854005545" className="text-violet-400 hover:underline">085 - 400 55 45</a> · <a href="https://lifegix.nl" className="text-violet-400 hover:underline">lifegix.nl</a></p>
          </div>

        </section>
      </div>
    </main>
  );
}
