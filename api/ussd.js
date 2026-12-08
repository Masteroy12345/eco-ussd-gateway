const MENUS = {
  '': 'CON ÉCO-RESPONSABLE (*123#)\n1. Signaler un dépôt sauvage\n2. Horaires collecte HYSACAM\n3. Mes éco-crédits & MoMo/OM\n4. Vendre un lot trié (B2C)\n5. Points de dépôt proches\n6. Suivi signalement & Bacs\n7. Espace Agent HYSACAM',
  '1': 'CON [USSD 02] Signaler un dépôt — Quartier :\n1. Melen / Ngoa-Ekellé\n2. Mokolo / Centre-Ville\n3. Bastos / Nlongkak / Etoudi\n4. Biyem-Assi / Mvan\n0. Retour',
  '1*1': 'CON [USSD 03] Gravité (Melen) :\n1. Débordement bac HYSACAM\n2. Dépôt sauvage bloquant\n3. Caniveau bouché\n4. Bac endommagé',
  '1*2': 'CON [USSD 03] Gravité (Mokolo) :\n1. Débordement bac HYSACAM\n2. Dépôt sauvage bloquant\n3. Caniveau bouché',
  '1*3': 'CON [USSD 03] Gravité (Bastos/Nlongkak) :\n1. Débordement bac HYSACAM\n2. Dépôt sauvage bloquant',
  '1*4': 'CON [USSD 03] Gravité (Biyem-Assi/Mvan) :\n1. Débordement bac HYSACAM\n2. Dépôt sauvage bloquant',
  '2': 'CON [USSD 11] Horaires HYSACAM — Branche :\n1. T-012 Nord (Bastos/Etoudi/Nlongkak)\n2. T-014 Centre (Mokolo/Warda/Centre)\n3. T-016 Sud (Ngoa/Melen/Biyem-Assi/Mvan)',
  '2*1': 'END [USSD 12] Branche T-012 Nord :\nPassage : Lun/Mer/Ven 06h30.\nRappel SMS activé gratuitement.',
  '2*2': 'END [USSD 12] Branche T-014 Centre :\nPassage quotidien : 07h00.\nRappel SMS activé gratuitement.',
  '2*3': 'END [USSD 12] Branche T-016 Sud :\nPassage : Mar/Jeu/Sam 07h15.\nRappel SMS activé gratuitement.',
  '3': 'CON [USSD 14] Solde : 1 450 Éco-crédits (2 900 FCFA)\n1. Retrait MTN MoMo\n2. Retrait Orange Money\n3. Commander sacs de pré-tri\n4. Historique des gains',
  '3*1': 'CON [USSD 15] Retrait MTN MoMo :\n1. 1 000 FCFA (500 pts)\n2. 2 000 FCFA (1 000 pts)',
  '3*2': 'CON [USSD 19] Retrait Orange Money :\n1. 1 000 FCFA (500 pts)\n2. 2 000 FCFA (1 000 pts)',
  '3*3': 'END [USSD 24] Code retrait sacs de pré-tri : #SAC-YDE-408 au Hub Valorisation HYSACAM (Modèle Camtel).',
  '3*4': 'END [USSD 25] Gains récents :\n+25 pts Signalement Melen\n+400 pts Lot PET 8kg\n+150 pts Tri Carton',
  '4': 'CON [USSD 26] Vendre un lot trié — Matière :\n1. Plastique PET (250 FCFA/kg)\n2. Aluminium Canettes (650 FCFA/kg)\n3. Carton propre (120 FCFA/kg)',
  '4*1': 'END [USSD 29] Lot PET enregistré ! Présentez le code #PET-912 au Hub Valorisation (Modèle Camtel) pour pesée & paiement MoMo.',
  '4*2': 'END [USSD 29] Lot Aluminium enregistré ! Code #ALU-441 au Hub Valorisation (Modèle Camtel).',
  '4*3': 'END [USSD 29] Lot Carton enregistré ! Code #CAR-305 au Hub Valorisation (Modèle Camtel).',
  '5': 'END [USSD 30] Points proches (Yaoundé) :\n1. Carrefour Melen (450 m)\n2. Marché Mokolo (1.2 km)\n3. Hub Valorisation HYSACAM (2.1 km)',
  '6': 'END [USSD 34] Suivi #ECO-YDE-104 :\nStatut : Benne T-016 en route (ETA 14 min).\nMerci pour votre civisme !',
  '7': 'CON [USSD 51] Espace Agent HYSACAM :\n1. Démarrer tournée\n2. Valider pesée Hub\n3. Déclarer panne benne',
  '7*1': 'END [USSD 52] Tournée synchronisée sur Appwrite (ECO-RESPONSABLE). Bonne route !',
  '7*2': 'END [USSD 55] Pesée Hub validée & créditée au citoyen via Appwrite.',
  '7*3': 'END [USSD 58] Alerte panne transmise au Back-Office HYSACAM.',
};

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();

  const body = req.method === 'POST' ? (req.body || {}) : (req.query || {});
  const text = String(body.text || '').trim();
  const phone = String(body.phoneNumber || '+237670000000');

  let reply = MENUS[text];
  if (!reply && text.startsWith('1*') && text.split('*').length >= 3) {
    reply = `END [USSD 05] Signalement enregistré sur Appwrite !\nRéf : #ECO-${Date.now().toString().slice(-4)}\nTél : ${phone}\n+25 Éco-crédits attribués.`;
  } else if (!reply && (text.startsWith('3*1*') || text.startsWith('3*2*'))) {
    const prov = text.startsWith('3*1*') ? 'MTN MoMo' : 'Orange Money';
    reply = `END [USSD 18] Retrait ${prov} confirmé !\nVirement en cours vers ${phone}.`;
  } else if (!reply) {
    reply = MENUS[''];
  }

  res.status(200).setHeader('Content-Type', 'text/plain; charset=utf-8').send(reply);
}
