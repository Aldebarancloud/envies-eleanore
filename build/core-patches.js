/*
 * Correctifs appliqués au noyau compilé (catalogue-core-1.3.0.min.js).
 *
 * Le noyau est le bundle SPFx d'origine (v1.3.0) : ses sources TypeScript ne sont
 * pas disponibles. On le modifie uniquement par remplacements textuels exacts :
 * chaque `once(avant, après, libellé)` doit trouver exactement UNE occurrence,
 * sinon le build s'arrête. Toute la logique nouvelle vit dans src/extension.js
 * (window.__eleanoreExt), le noyau se contente de l'appeler (X.xxx).
 */
"use strict";
module.exports = function applyCorePatches(once, opts) {
  // --- Passerelle : nouveaux champs du catalogue
  once("LienKingJouet,LienSmythsToys\",\"&$top=100\"", "LienKingJouet,LienSmythsToys,CadeauCommun,MontantPromis,NbParticipants,DescriptionIdee\",\"&$top=100\"", "select catalogue");
  once("image:e.safeImage(t.LienImage),etat:t.EtatCadeau}",
    'image:t.LienImage?e.safeImage(t.LienImage):"",etat:t.EtatCadeau,moment:"Moments à partager"===t.Categorie,commun:!!t.CadeauCommun,promis:Number(t.MontantPromis)||0,nbp:Number(t.NbParticipants)||0,desc:t.DescriptionIdee||""}',
    "mapping");

  once('a=[["Boutique Tonies",t.LienAchat]','a=[[function(u){try{var h=new URL(u).hostname.replace(/^www\\./,"");return/tonies/.test(h)?"Boutique Tonies":/amazon/.test(h)?"Amazon":/kingjouet/.test(h)?"King Jouet":/grande-?recre/.test(h)?"La Grande Récré":/smyths/.test(h)?"Smyths Toys":/fnac/.test(h)?"Fnac":h.split(".")[0].replace(/^./,function(c){return c.toUpperCase()})}catch(x){return"Boutique"}}(t.LienAchat),t.LienAchat]',"libellé boutique");
  // --- Variables et initialisation de l'extension
  once("var h,b,g,v,y,S,D,I,x,C,O,w,E,A,L=this;", "var h,b,g,v,y,S,D,I,x,C,O,w,E,A,X,L=this;", "var X");
  once("e.innerHTML=r.html,[4,i.identity()]",
    "e.innerHTML=r.html,X=window.__eleanoreExt(e,i,{rerender:function(){D&&D.length&&u()},reload:function(){return f()},fmt:function(n){return w(n)},esc:v,D:function(){return D},C:function(){return C},hero:r.heroImage}),[4,i.identity()]",
    "init ext");
  once("h||(D=e[0],C=e[1],u())", "h||(D=e[0],C=e[1],X.data(),X.ready.then(function(){h||u()}))", "data hook");
  once("i.__adm&&D.length&&u()}).catch(function(){})", "X.admin(i.__adm),i.__adm&&D.length&&u()}).catch(function(){X.admin(!1)})", "admin hook");
  once('(!_||"Disponible"===d(e))', '(!_||X.avail(e,d(e)))', "filtre disponibles");

  // --- Statut, filtre, tri
  once("function d(e){var t=c(e.id);return t?E[t.state]:e.status}", "function d(e){var t=c(e.id);return t?E[t.state]:X.status(e)}", "statut");
  once("b=D.filter(function(e){return e.active&&e.links.length&&null!==e.price})", "b=D.filter(function(e){return e.active&&e.links.length&&(null!==e.price||e.moment)})", "filtre");
  once(".sort(function(p,q){return(parseInt(p.priority,10)||9)-(parseInt(q.priority,10)||9)})", ".sort(function(p,q){return X.lvl(p)-X.lvl(q)})", "tri");

  // --- Cœurs de l'échelle d'envie
  once('(k?v(o.replace(/^\\d+ — /,"")):"Envie : non classée")', '(k?v(["","❤️❤️❤️ ","❤️❤️ ","❤️ ",""][k]+o.replace(/^\\d+ — /,"")):"Envie : non classée")', "coeurs sélecteur");
  once('<option value="1">Coup de cœur</option><option value="2">Elle adorerait</option><option value="3">Ça lui ferait plaisir</option>', '<option value="1">❤️❤️❤️ Coup de cœur</option><option value="2">❤️❤️ Elle adorerait</option><option value="3">❤️ Ça lui ferait plaisir</option>', "coeurs filtre");
  once('v(s.priority?"Envie d’Eléanore : "+String(s.priority).replace(/^\\d+\\s*[—·-]\\s*/,""):"Les parents n’ont pas encore classé cette idée par niveau d’envie.")', '(s.priority?"Envie d’Eléanore : "+X.prioImg(parseInt(s.priority,10)||0)+v(String(s.priority).replace(/^\\d+\\s*[—·-]\\s*/,"").replace(/^🌱\\s*/,"")):v("Les parents n’ont pas encore classé cette idée par niveau d’envie."))', "coeurs fiche");

  // --- Illustrations de catégorie (cartes sans photo, catégories à venir)
  once('e.image||r.heroImage', 'e.image||X.catImg(e)', "image carte");
  once('s.image||r.heroImage', 's.image||X.catImg(s)', "image fiche");
  once('M="Vêtements"===I?r.marionImage:r.heroImage', 'M="Vêtements"===I?X.marionImg():X.catImg(null,I)', "image à venir");

  // --- Carte
  const badgeFrom = `<div class="badges"><span class="agebadge">').concat(v(e.age||"Âge à préciser"),'</span>').concat(e.priority&&["","Coup de cœur","Elle adorerait","Ça lui ferait plaisir","🌱 Pour plus tard"][parseInt(e.priority,10)]?'<span class="enviebadge'+(4===parseInt(e.priority,10)?" later":"")+'">'+v(["","Coup de cœur","Elle adorerait","Ça lui ferait plaisir","🌱 Pour plus tard"][parseInt(e.priority,10)])+"</span>":"",'</div>')`;
  once(badgeFrom, `<div class="badges">').concat(X.badges(e),'</div>')`, "badges");
  once(`.join("")+"</select>":"",'<div class="cardfooter"><div class="price">').concat(w(e.price),'<small>prix indicatif</small></div><button data-open="').concat(e.id,'">Voir & réserver</button>`,
    `.join("")+"</select>":"",X.cardExtra(e),'<div class="cardfooter"><div class="price">').concat(X.price(e),'</div><button data-open="').concat(e.id,'">'+X.cta(e)+'</button>'+X.quick(e)+'`,
    "pied de carte");
  once('e.querySelectorAll("[data-reset]").forEach(function(e){return e.onclick=l})', 'X.bind(),e.querySelectorAll("[data-reset]").forEach(function(e){return e.onclick=l})', "bind");
  once('g("#bookingCount").textContent=C.filter(function(e){return["pending","Réservé","Acheté"].includes(e.state)}).length', 'g("#bookingCount").textContent=C.filter(function(e){return["pending","Réservé","Acheté"].includes(e.state)}).length+X.partCount()', "compteur");

  // --- Fiche cadeau
  once('f=s.active&&s.links.length&&null!==s.price&&"Disponible"===s.status&&!l', 'f=s.active&&s.links.length&&(null!==s.price||s.moment)&&!s.commun&&"Disponible"===s.status&&!l', "réservable");
  once('g("#detail").open||g("#detail").showModal(),', 'X.detail(s,l),g("#detail").open||g("#detail").showModal(),', "détail");
  once("Réservation confirmée. Vous pouvez acheter le modèle exact.", "Réservation confirmée ! Vous pouvez l’acheter (modèle exact) et laisser un petit mot pour Eléanore.", "message confirmé");
  once('g("#reservationResult")&&(g("#reservationResult").textContent=s),o(s)', 'g("#reservationResult")&&(g("#reservationResult").textContent=s),X.afterConfirm(t),o(s)', "après confirmation");

  // --- Mes réservations
  once('.concat(e.message?"<p>"+v(e.message)+"</p>":"").concat("Réservé"===e.state?', '.concat(e.message?"<p>"+v(e.message)+"</p>":"",X.bookExtra(e,t)).concat("Réservé"===e.state?', "réservation : extra");
  once('"Réservation annulée. Le cadeau sera à nouveau proposé après actualisation de sa disponibilité.")}}))}', '"Réservation annulée. Le cadeau sera de nouveau proposé aux autres d’ici une demi-heure.")}}),X.afterBookings())}', "après réservations");
  once('<h2>Mes réservations</h2><p class="softnote">Vous seul et les parents pouvez consulter vos réservations. Attendez leur confirmation avant d’acheter.</p>',
    '<h2>Mes réservations</h2><p class="softnote">Vous seul et les parents pouvez consulter vos réservations et participations. Attendez la confirmation avant d’acheter.</p>', "texte réservations");

  // --- Gabarit HTML
  once('<div id="parentbar" class="parentbar" hidden><span>Espace parents</span><button id="askClaude" type="button">Vérifier les prix et les liens avec Claude</button></div>',
    '<div id="parentbar" class="parentbar" hidden><span>Espace parents</span><div class="pbtns"><button id="pDash" type="button" hidden>🎁 Qui a offert quoi<em id="pDashN" hidden></em></button><button id="pFiche" type="button" hidden>📏 Sa fiche</button><button id="pMoment" type="button" hidden>✨ Ajouter un moment</button><button id="pInv" type="button" hidden>📨 Inviter des proches</button><button id="pLink" type="button" hidden>🔗 Ajouter par lien<em id="pLinkN" hidden></em></button><button id="pAmb" type="button" hidden>🎨 Ambiance</button><button id="askClaude" type="button">Vérifier les prix avec Claude</button></div></div>',
    "bandeau parents");
  once('<h2>Qu’est-ce qui lui ferait plaisir ?</h2></div></div>', '<h2>Qu’est-ce qui lui ferait plaisir ?</h2></div></div><div id="fiche" class="fiche" hidden></div>', "fiche");
  once('<button data-category="Autres idées">', '<button data-category="Moments à partager">Moments à partager <span>À venir</span></button><button data-category="Autres idées">', "catégorie moments");
  once('<p class="softnote">Votre connexion Microsoft protège vos réservations.', '<p class="softnote">Certains cadeaux s’offrent à plusieurs : vous promettez simplement un montant. Après une réservation, vous pouvez laisser un petit mot (écrit, vocal ou vidéo) pour Eléanore. Votre connexion Microsoft protège vos réservations.', "aide");

  once("Voir les 3 étapes →", "Voir le guide →", "bouton aide bas");
  once('"Le dressing de Tatie Marion":"De nouvelles idées se préparent…","</h3><p>Cette liste', '"Le dressing de Tatie Marion":"De nouvelles idées se préparent…","</h3>"+X.emptyNote(I)+"<p>Cette liste', "taille Marion");
  // --- Kit DA : états vides
  once(':"<h3>Pas encore d’idée avec ces critères.</h3><p>"', ':X.emptyImg()+"<h3>Pas encore d’idée avec ces critères.</h3><p>"', "état vide filtres");
  once(':"<p>Vous n’avez pas encore réservé de cadeau.', ':X.emptyImg(1)+"<p>Vous n’avez pas encore réservé de cadeau.', "état vide réservations");

  // --- v1.25 : les favoris n'étaient jamais mémorisés. Le noyau (TypeScript compilé
  // sans downlevelIteration) convertissait le Set des favoris avec __spreadArray,
  // qui renvoie [] pour un Set : on enregistrait toujours une liste vide.
  once("localStorage.setItem(S,JSON.stringify(a([],O,!0)))", "localStorage.setItem(S,JSON.stringify(Array.from(O)))", "favoris mémorisés");

  // --- v1.25 : demande refusée par le flux (cadeau pris entre-temps…). Avant, seul un
  // texte contenant « refus / indisponible / impossible / non confirm » était compris
  // comme un refus ; tout autre message laissait la demande « en cours » 2 minutes.
  // Désormais : pas de lien de réservation + résultat différent du texte par défaut
  // « En cours de confirmation… » = refus.
  once('/non confirm|refus|indisponible|impossible/i.test(e.Resultat||"")?"refused":"pending"', '(e.Resultat&&!/^\\s*en cours/i.test(e.Resultat)||/non confirm|refus|indisponible|impossible/i.test(e.Resultat||""))?"refused":"pending"', "refus compris");

  if (opts.hideTechnicalItem) {
    // --- Élément technique du flux « Maintien en éveil » : jamais affiché
    once('case 1:return[2,t.sent().map(function(t){var n=null==t.Prix', 'case 1:return[2,t.sent().filter(function(t){return!/^Contrôle technique/.test(t.Title||"")}).map(function(t){var n=null==t.Prix', "masquer élément technique");
  }
};
