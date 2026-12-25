# Carte du code

_Générée par `node outils/carte.cjs`, ne pas modifier à la main. Numéros de ligne : début de chaque section._

# index.html : 117 sections, 998 fonctions

## EFFETS VISUELS · ligne 53

## DEUXIÈME VAGUE · ligne 106

## BANDEAU DU DÉFI (écran principal de tous) · ligne 152

## TROISIÈME VAGUE · ligne 182

## THÈME NOËL (défi de décembre) · ligne 225

## PERSONNAGES ANIMÉS DES DÉFIS · ligne 237

## COMPTE À REBOURS DU DÉFI · ligne 317

## MODE TV (salle de sport) · ligne 335

## GARDES · ligne 433

## LE MOT DU SERGENT-CHEF · ligne 461

## OBJECTIF BONUS, VITRINE DES DÉFIS · ligne 478

## ACCUEIL PERSONNALISÉ, CONNEXION · ligne 518

## SUIVI DE LA PARTICIPATION (admin) · ligne 536

## FLAMME, BRAVOS, SERGENT SUR LE NIVEAU · ligne 542

## RECORD, DÉFI DU JOUR, COMPTE À REBOURS, SIMULATEUR · ligne 557

## LA SALLE, PROGRAMMATION, UTILISATION · ligne 582

## DUELS, MUR DES PHOTOS · ligne 600

## DÉCO DE NOËL · ligne 620
- Mode terrain (saisie mobile)

## Séances — habillage visuel + effets (idées validées par Christian le 14/09/2026) · ligne 863

## MÉNAGE · ligne 902

## MON SPORT — l'application de Christian, mise à disposition de la caserne · ligne 954

## DÉFIS COLLECTIFS · ligne 1036

## AIDE · ligne 1117

## SÉANCE DE GARDE (mode TV) · ligne 1152

## ANIMATIONS PLEIN ÉCRAN (mode TV) · ligne 1404
- Rôle Administrateur
- Comptes secondaires
- Anti-perte de saisie
- Saisie sans réseau

Fonctions : `updateDirtyFlag`, `lireLocal`, `sauverBrouillon`, `effacerBrouillon`, `sauverCache`, `effacerCache`, `proposerBrouillon`, `markDirty`, `clearDirty`, `cleanName`, `loadFromSupabase`, `saveToSupabase`, `updateSupabaseStatus`, `escAttr`, `getAge`, `txtAge`, `getTranche`, `getLevelBadge`, `getAppreciation`, `participationRate`, `getPartClass`, `timeToSec`, `secToTime`, `getTrancheErgo`, `evalRameur`, `evalTest`, `getNiveauGlobal`, `toggleLoginPass`, `doLogin`

## APERÇU « VUE CHEF » (administrateur) · ligne 2482

Fonctions : `choisirApercuChef`, `entrerApercuChef`, `quitterApercu`, `doLogout`, `finaliserConnexion`, `onAuthSuccess`, `tabAutorise`, `applyPermissions`, `resoudreRole`, `showLoginScreen`, `initAuth`, `switchTab`, `switchTabInterne`, `renderAll`, `renderDashboard`, `anneauSvg`, `barreNiveaux`, `comptesNiveaux`, `renderDashboardVisuel`, `parNomPrenom`, `renderSaisie`, `updateField`, `saveAll`, `deletePompier`, `showAddPompier`, `ouvrirModifPompier`, `fermerModifPompier`, `masqueDate`, `chiffresEnDate`, `dateNaissanceTxt`, `lireNaissance`, `lireAnniv`, `validerModifPompier`, `closeModal`, `addPompier`, `creerAccesApresAjout`, `pompiersCampagne`

## SYNTHÈSE CODES COULEUR (pour le chef de centre) · ligne 2777

Fonctions : `badgeHtml`, `iconeTest`, `epreuvesPassees`

## SYNTHÈSE PUBLIÉE (comptes « vue chef ») · ligne 2796

Fonctions : `estChef`, `chargerSynthesePubliee`, `publierSyntheseDiffere`, `publierSynthese`, `syntheseLignes`, `syntheseResume`, `pastilleHtml`, `renderSynthese`

## PLANNING DES SESSIONS ICP · ligne 2886

Fonctions : `chargerSessions`, `aujourdhuiISO`, `sessionsAVenir`, `prochaineSession`, `dateLongue`, `libelleSession`, `testsManquants`, `renderSessions`, `ajouterSession`, `supprimerSession`

## ACCÈS DES POMPIERS · ligne 2953

Fonctions : `renderAccesPompiers`, `aVueChef`, `boutonVueChef`, `basculerVueChef`, `messageAccesPompier`, `creerAccesPompier`, `activerAccesPompier`, `nouveauMdpPompier`, `supprimerAccesPompier`

## TABLEAU DES IDENTIFIANTS · ligne 3042

Fonctions : `chargerMdpProvisoires`, `nomCompte`, `renderIdentifiants`, `messageIdentifiants`, `renvoyerIdentifiants`, `identifiantsPDF`

## MESSAGE DE BIENVENUE · ligne 3114

Fonctions : `afficherBienvenue`, `pastille`, `fermerBienvenue`

## BILAN DE FIN DE CAMPAGNE · ligne 3140

Fonctions : `fermerBilan`, `ouvrirBilanCampagne`, `validerBilanCampagne`, `messageBilanChef`, `messageBilanPompiers`

## RELANCE DES POMPIERS NON ÉVALUÉS · ligne 3204

Fonctions : `genererRelance`

## FICHE INDIVIDUELLE (PDF) · ligne 3217

Fonctions : `dessinerFiche`

## EFFETS VISUELS · ligne 3300

Fonctions : `animerOnglet`, `animerNombre`, `pas`, `confettis`, `vibrer`, `courbeNiveaux`

## DEUXIÈME VAGUE · ligne 3344

Fonctions : `fin`, `cocheSauvegarde`, `badgesFiche`, `jaugeTest`, `jaugeHtml`, `basculerThemeAnime`

## BANDEAU DU DÉFI SUR L'ÉCRAN PRINCIPAL · ligne 3413

Fonctions : `dfsDefiDuBandeau`, `quandContrib`, `renderBandeauDefi`, `ouvrirAjoutDefi`

## MODE TV (télé ou tablette de la salle de sport) · ligne 3468

Fonctions : `estEcran`, `preparerCompteEcran`, `lienAjout`, `qrSvg`, `ouvrirModeTV`, `fermerModeTV`, `tvPleinEcran`, `tvGarderAllume`

## RADIO DE LA SALLE (mode TV) : radios qui bougent, gratuites, en direct · ligne 3516

Fonctions : `radioVoulue`, `radioMemo`, `radioMaj`, `radioHtml`, `radioJouer`, `radioReprendre`, `radioCouper`, `radioBasculer`, `radioChanger`

## LA VIE DE LA SALLE (mode TV) : alerte séance, Sergent-Chef au micro, mode nuit, météo, anniversaires, pompier du mois · ligne 3571
- Le haut-parleur du Sergent-Chef
- Alerte séance en direct
- Le micro : quelques annonces par jour, jamais la nuit
- Mode nuit : 22 h – 6 h, écran sombre et radio coupée (OK sur la télécommande = 30 min de répit)
- Météo de Cruzy et de Quarante (Open-Meteo, gratuit, sans clé, un seul appel pour les deux)

Fonctions : `slugNom`, `sgtNom`, `hmMaintenant`, `personnes`, `annivDe`, `annivsDuJour`, `pompierDuMois`, `titreDuMois`, `deMois`, `moisTitreVisible`, `fetesHtml`, `afficheDuMois`, `radioDucker`, `radioCible`, `tvSonPossible`, `sgtDire`, `sonContexte`, `sonCharger`, `jouerSuite`, `sgtSuivant`, `sgtAncien`, `joue`, `hasard`, `tvVerifNouveautes`, `tvBadgesNouveaux`, `tvAlerteSuivante`, `paliersNouveaux`, `feteBonusAppli`, `sgtAnnonce`, `sgtTic`, `tvEstNuit`, `tvNuitTic`, `tvNuitHtml`, `chargerMeteo`, `meteoIcone`, `meteoConseil`, `meteoHtml`

## FÊTE DU JOUR (calendrier français des prénoms) : écran de veille, en-tête de la télé, « Bonne fête » aux pompiers du centre · ligne 3815

Fonctions : `feteDuJour`, `feteTexte`, `normPrenom`, `prenomsFetes`, `pompiersFetes`, `fetesTvHtml`, `tvSouris`, `radioVeille`, `tvAjuster`, `aventTvHtml`, `renderTV`

## SÉANCE DE GARDE (mode TV) : séance guidée au poids du corps, Sergent-Chef ou Sergente-Chef à l'écran · ligne 3939
- SÉANCE DU JOUR : 10 min, coach et niveau qui tournent, mêmes exercices pour toute la journée
- voix du coach : messages enregistrés (audio/garde/h ou f), la radio baisse pendant qu'il parle
- déroulé

Fonctions : `gardeVid`, `gardeBoutonHtml`, `gardeEl`, `gardeSauver`, `gardeHaut`, `gardeOuvrir`, `gardeRegle`, `gardeFermer`, `gardeHasard`, `gardeMelanger`, `seanceDuJourRegles`, `seanceDuJourPlan`, `seanceDuJourHtml`, `seanceDuJourLancer`, `gardePlan`, `gardeTaire`, `gardeDire`, `suivant`, `gardeBip`, `gardeBulle`, `gardePick`, `gardeDemarrer`, `gardeEntrer`, `gardeRestant`, `gardeMajChrono`, `gardeSeconde`, `gardeSuite`, `gardePause`, `gardeArreter`, `gardeTerminer`

## CÉRÉMONIE DE FIN DE DÉFI (mode TV) : les 4 jours qui suivent la fin d'un défi, toutes les 15 min, 45 s de fête · ligne 4131

Fonctions : `cerDefi`, `cerPodium`, `ceremonieTic`, `ceremonieAfficher`

## ANIMATIONS PLEIN ÉCRAN (mode TV) : toutes les 10 min, 2 min d'animation puis retour au mode TV · ligne 4166

Fonctions : `animReglages`, `animSauver`, `animBoutonHtml`, `animBloquee`, `animBravos`, `animDispo`, `animParticules`, `taille`, `neuve`, `pas`, `animBip`, `animHtmlDefi`, `animHtmlCitation`, `animExerciceDuJour`, `animExImage`, `animVideo`, `ok`, `animHtmlExercice`, `animChrono`, `animHtmlBravos`, `animHtmlSaviez`, `animChargerSessions`, `animRebours`, `animHtmlRebours`, `animReboursMaj`, `animHtmlGarde`, `animHtmlVeille`, `animAfficher`, `tic`, `tic2`, `animCompte`, `animFermer`, `animTic`, `animOuvrirReglages`, `animLireReglages`, `animFermerReglages`, `animVoir`

## RAME EN DIRECT sur le mode TV : dès qu'un téléphone diffuse une séance de rameur/SkiErg, la télé l'affiche · ligne 4532

Fonctions : `rameEcouter`, `rameOuvrir`, `rameFermer`, `apresChargementDefis`, `dfsAffichetteQR`

## GARDES (défi garde contre garde) · ligne 4607

Fonctions : `normGarde`, `gardeDe`, `listeGardes`, `nomGarde`, `couleurGarde`, `remplirListeGardes`, `dfsGardesStats`, `dfsGardesHtml`, `gardesLigneHtml`, `ouvrirAnnivs`, `majAnniv`, `fermerAnnivs`, `ouvrirGardes`, `fermerGardes`, `ajouterNomGarde`, `choisirGarde`, `renderGardes`

## LE MOT DU SERGENT-CHEF (mascotte du centre) · ligne 4701

Fonctions : `phrasesSergent`, `joursSansSeance`, `humeurSergent`, `cleJourSergent`, `renderMotSergent`, `sergentSuivant`, `taireSergent`

## OBJECTIF BONUS, CARTE « MON DÉFI » ET VITRINE DES MÉDAILLES · ligne 4814

Fonctions : `dfsBonus`, `palierBonus`, `nbPaliersBonus`, `jaugeContenu`, `pctAffiche`, `dfsBonusHtml`, `dfsMonBilan`, `dfsCarteBilan`, `lancer`, `cartePhotoRonde`, `carteDecor`, `carteMascotte`, `dfsCarteDessin`, `dessinePerso`, `vitrineDefisHtml`

## ACCUEIL PERSONNALISÉ (comptes reliés à un pompier) · ligne 4983

Fonctions : `annivPersoHtml`, `annivPersoEditer`, `annivPersoOk`, `annivPersoEnvoyer`, `notifPlusTard`, `notifPlusTardFaire`, `estIOS`, `notifPersoHtml`, `renderAccueilPerso`

## CODE DE LA BOÎTE À CLÉ DE LA SALLE (table salle_code : lu par les comptes connectés, pas par la télé ; saisi par l'admin) · ligne 5045

Fonctions : `cleCodeSalle`, `chargerCodeSalle`, `codeSalleCaseHtml`, `codeSalleVoir`, `codeSalleModifier`

## FLAMME DE RÉGULARITÉ, BRAVOS, MOT DU SERGENT SUR LE NIVEAU · ligne 5074

Fonctions : `flammeDe`, `flammeHtml`, `chargerBravos`, `dfsBravo`, `dfsSeancesHtml`, `sergentNiveauHtml`

## RECORDS, DÉFI DU JOUR, COMPTE À REBOURS ICP, SIMULATEUR · ligne 5125

Fonctions : `dfsRecord`, `dfsRecordHtml`, `cleCasesLocales`, `casesLocales`, `sauverCasesLocales`, `migrerAnciennesCases`, `chargerCases`, `marquerCase`, `nbDefisJour`, `defiDuJourHtml`, `cocherDefiJour`, `compteReboursIcpHtml`, `simulateurHtml`, `majSimulateur`

## DÉCO DE NOËL (automatique du 1er au 31 décembre) · ligne 5233
- Calendrier de l'Avent
- Grand final du 24 décembre : le traîneau décolle

Fonctions : `estPeriodeNoel`, `bonnetSvg`, `guirlandeHtml`, `appliquerNoel`, `neigeVoulue`, `basculerNeige`, `demarrerNeige`, `taille`, `arreterNeige`, `apercuNoel`, `joursAvantNoel`, `jourAvent`, `jourIsoAvent`, `aventOuvertes`, `renderAvent`, `ouvrirAvent`, `fermerAvent`, `dessinerAvent`, `caseAvent`, `finalNoel`

## AFFICHE ET MESSAGE WHATSAPP DU SERGENT-CHEF (admin, en un clic) · ligne 5361

Fonctions : `dfsPointSituation`, `prenomDe`, `dfsMessageWhatsapp`, `dfsAfficheWhatsapp`

## TRAJETS DES DÉFIS (carte en direct sur la télé et dans Défis, infographie de bilan à partager) · ligne 5437
- fond
- tracé : reste à faire (pointillé), fait (lumineux)
- graduations (tous les N km, étiquette tous les 5 repères)
- placement des textes : sans chevauchement, loin du tracé
- étapes
- position actuelle
- bandeau d'info

Fonctions : `trajetDuDefi`, `trajetLongueur`, `trajetFond`, `trajetCalc`, `trajetPt`, `trajetD`, `trajetScene`, `placer`, `etiquette`, `trajetVersSvg`, `f`, `trajetSurCanvas`, `trajetSvg`, `dfsInfographieTrajet`

## QUI EST À LA SALLE ? (table salle_presence : chacun se signale lui-même, effacé tout seul après 90 min) · ligne 5652

Fonctions : `chargerPresence`, `presenceMoi`, `depuisTxt`, `presenceBlocHtml`, `presenceRafraichir`, `presenceArriver`, `presenceQuitter`, `salleTvHtml`, `presenceTvTic`

## PHOTO DE L'ÉCRAN DE LA MACHINE (défis en km ou en m) · ligne 5697

Fonctions : `ocrBoutonHtml`, `ocrPhoto`, `ocrFenetre`, `ocrCharger`, `ocrPreparer`, `ocrPropositions`, `ocrLire`, `ocrChoisir`

## « MON ANNÉE » EN HISTOIRE (écrans qui défilent, comme une story, puis la carte à partager) · ligne 5768

Fonctions : `anneeSerie`, `anneeRang`, `anneeStory`, `img`, `anneeAller`, `anneeFermer`

## « MON ANNÉE » (carte à partager, de décembre à fin janvier ; l'admin la voit toute l'année) · ligne 5814

Fonctions : `monAnnee`, `boutonAnneeHtml`, `carteAnnee`

## BILAN DE L'ANNÉE DU CENTRE (image à partager, admin ; affichée en décembre et janvier) · ligne 5865

Fonctions : `anneeCentre`, `boutonBilanCentreHtml`, `bilanCentreAnnee`, `hasard`

## BADGES DE DÉFI SUR LA FICHE · ligne 5934

Fonctions : `badgesPerso`, `badgesDefis`, `h`

## INSCRIPTIONS AUX SESSIONS ICP (table inscriptions_icp ; places limitées par sessions_icp.places) · ligne 5967

Fonctions : `chargerInscriptions`, `inscritsDe`, `estInscrit`, `basculerInscription`, `inscriptionHtml`, `estValentin`, `chargerBinomes`, `binomesDe`, `monBinome`, `binomeLigne`, `binomeRecues`, `binomeEnvoyee`, `binomeLibres`, `duoNom`, `duosClassement`, `binomeErreur`, `binomeApres`, `binomeInviter`, `binomeAccepter`, `binomeRetirer`, `binomesCandidats`, `binomesTirer`, `duosHtml`, `binomeInvitCaseHtml`, `dfsMachines`, `machineChoisie`, `machineChoixHtml`, `duosTvHtml`, `coeursHtml`

## SÉANCE SURPRISE DU LUNDI : une séance de 20 min tirée au sort pour la semaine ; la cocher donne des badges · ligne 6118

Fonctions : `surpriseRegles`, `surprisePlan`, `surpriseNb`, `surpriseBadge`, `surpriseCaseHtml`, `surpriseOuvrir`, `surpriseCocher`

## PLAN DE PRÉPARATION ICP (3 semaines avant la session) : 3 séances par semaine sur les tests à travailler · ligne 6155

Fonctions : `prepaPlanHtml`

## PALMARÈS DES DÉFIS (onglet Défis) : tous les défis terminés, avec le total et le podium · ligne 6168

Fonctions : `palmaresHtml`

## CHRONO DE LA SALLE : lancé depuis un téléphone, affiché en grand sur la télé (canal Realtime « chrono-salle », rien n'est enregistré) · ligne 6183

Fonctions : `chronoCanalOuvrir`, `chronoEnvoyer`, `chronoOuvrir`, `chronoPreset`, `chronoValeurs`, `chronoDureeTxt`, `chronoLancer`, `chronoStop`, `chronoRecu`, `c`, `chronoEtat`, `chronoTic`, `chronoFermer`

## SCÈNE « L'EVEREST À L'ESCALIER » (mars) : le pompier grimpe la montagne, les camps se débloquent (1 étage = 3 m) · ligne 6254

Fonctions : `estEverest`, `evPos`, `SceneEverest`, `R`, `sur`, `taille`, `ciel`, `montagnes`, `nuagesAnim`, `chemin`, `camps`, `grimpeur`, `vent`, `fete`, `image`, `everestSceneHtml`, `everestBrancher`, `everestCampTxt`

## MESSAGE DU CHEF (table messages_centre) : bandeau sur la télé et l'accueil de chacun jusqu'à la date choisie · ligne 6338

Fonctions : `chargerMessages`, `messagesActifs`, `messageTvHtml`, `messageAccHtml`, `messageOuvrir`, `messageEnvoyer`, `messageRetirer`

## JOKER BLESSURE / CONGÉS (table flamme_pauses) : la flamme de régularité ne s'éteint pas pendant la pause · ligne 6367

Fonctions : `chargerPauses`, `semaineEnPause`, `pauseActive`, `pauseHtml`, `pauseOuvrir`, `pauseEnvoyer`, `pauseFinir`

## BOÎTE À IDÉES (table idees_boite) : chacun propose, l'admin répond ; les idées adoptées sont visibles de tous · ligne 6399

Fonctions : `chargerIdees`, `ideesNouvelles`, `ideesHtml`, `ligne`, `ideeEnvoyer`, `ideeStatut`, `ideeRepondre`, `ideeSupprimer`

## PROPOSER ET VOTER LES DÉFIS (tables defis_propositions, defis_tours, defis_votes) · ligne 6428
- formulaire (proposer, ou ajuster pour l'admin)
- actions

Fonctions : `chargerPropositions`, `propDe`, `propTour`, `voteOuvert`, `propGagnante`, `voteADepouiller`, `propResultats`, `monVote`, `voteAFaire`, `propAValider`, `propRetirable`, `propDuree`, `propJour`, `propAuteurDuDefi`, `propTexteHtml`, `propAlerteHtml`, `propAller`, `propositionsHtml`, `voteHtml`, `propAdminBoutons`, `propAdminHtml`, `propPourVote`, `propNouvelle`, `propModifier`, `propHaut`, `propAnnuler`, `propLireForm`, `v`, `propTheme`, `propFormulaire`, `propAction`, `propVerif`, `propEnvoyer`, `propStatut`, `propEcarter`, `propSupprimer`, `propVoter`, `voteOuvrir`, `voteClore`, `propLancer`, `propApresLancement`, `propAccueilHtml`

## BILAN DU MOIS EN IMAGE (admin, à partager sur WhatsApp ; proposé sur l'accueil du 1er au 7 du mois) · ligne 6612

Fonctions : `bilanMoisPrecedent`, `nomMoisDe`, `bilanMoisBoutonHtml`, `bilanMoisDonnees`, `bilanMoisImage`, `al`

## BILAN DU MOIS POUR LES CHEFS (PDF d'une page, chiffres collectifs uniquement) · ligne 6669

Fonctions : `bilanMoisPDF`

## LA SALLE : MACHINES EN PANNE (table pannes) · ligne 6711

Fonctions : `chargerPannes`, `pannesOuvertes`, `salleHtml`, `ouvrirPanne`, `fermerPanne`, `photoPanne`, `envoyerPanne`, `panneReparee`, `voirPhotoPanne`

## PROGRAMMER LES DÉFIS DE L'ANNÉE (admin) · ligne 6772

Fonctions : `moisAVenir`, `defiDuMois`, `chargerGardeProchaine`, `gardeProchaine`, `gardeProchaineDate`, `gardeQuand`, `gardeJourTxt`, `gardeHeureTxt`, `gardeModelisations`, `gardeExosBanque`, `gardeImg`, `exoSrc`, `gardeAContenu`, `gardeMessage`, `gardePartager`, `gardeProgrammeHtml`, `gardeProchaineHtml`, `gardeCompterExos`, `sauverGardeProchaine`, `effacerGardeProchaine`

## RELANCE DU SERGENT-CHEF (admin) : réglage lu par la fonction serveur envoyer-rappels · ligne 6881

Fonctions : `chargerRelance`, `relanceInactifs`, `relanceHtml`, `sauverRelance`, `programmeAnneeHtml`, `programmerDefi`, `programmerTout`

## TABLEAU DE BORD D'UTILISATION (admin, onglet Comptes) · ligne 6935

Fonctions : `chargerUtilisation`, `utilisationHtml`

## DUELS (un pompier en défie un autre sur le défi en cours, jusqu'au dimanche) · ligne 6958

Fonctions : `chargerDuels`, `scoreDuel`, `dimancheProchain`, `duelsHtml`, `lancerDuel`, `repondreDuel`

## MUR DES PHOTOS (photo d'une séance, validée par l'admin avant de s'afficher) · ligne 7004

Fonctions : `chargerPhotosSeances`, `photoDeContrib`, `ajouterPhotoSeance`, `retirerPhotoSeance`, `validerPhotoSeance`, `voirPhotoSeance`, `murPhotosHtml`, `tvPhotoHtml`, `feterPalierDefi`

## TROISIÈME VAGUE · ligne 7064

Fonctions : `iconeSvg`, `poserIconesOnglets`

## PERSONNAGES ANIMÉS · ligne 7096

Fonctions : `humeurDefi`, `themeIc`, `iconeDefi`, `personnageHtml`, `IMG_D`, `decorsHtml`

## HUMOUR DES DÉFIS (Noël, Movember) · ligne 7147

Fonctions : `themeHumour`, `phraseDuJour`, `phraseAuHasard`, `sexeDe`, `titreHumour`, `oeufDePaques`

## THÈME NOËL : « Aidons le Père Noël à skier » · ligne 7193

Fonctions : `estNoel`, `neigeHtml`, `etapeNoel`, `estGalette`, `formeConfettis`, `estMovember`, `bateauHtml`, `chargerPhotos`, `avatarMini`, `initialesDe`, `peutChangerPhoto`, `choisirPhoto`, `retirerPhoto`, `majPastilleDefis`, `etatVide`, `pdfEntete`

## OBJECTIFS ET ÉVOLUTION PAR TEST · ligne 7273

Fonctions : `seuilsRameur`, `niveauTest`, `nombreFr`, `objectifTest`, `niveauPrecedentTest`, `evolutionTest`, `evolutionCampagne`

## MA PROGRESSION ICP, TEST PAR TEST (fiche : le pompier pour lui-même, l'admin pour tous) · ligne 7328

Fonctions : `progressionTestsHtml`

## PROGRAMME D'ENTRAÎNEMENT PERSONNALISÉ · ligne 7354

Fonctions : `allureKmh`, `tempsSur`, `construireProgramme`, `poids`, `texteNiveauCourt`, `renderProgramme`, `textePdf`, `programmePDF`, `renderFiche`, `ficheExportPDF`

## JOURNAL DES MODIFICATIONS (administrateur) · ligne 7547

Fonctions : `chargerJournal`, `vide`, `generateFichePDF`, `generateToutesFichesPDF`, `generateSynthesePDF`, `presence`, `renderBilan`, `getNiveauGlobal`, `getAge`, `renderEchelles`

## ZONES CARDIO — méthode FC Réserve (Karvonen) · ligne 7704

Fonctions : `getFcMax`, `getFcRepos`, `vo2maxRameur`, `setCardioField`, `reprendrePompierCalc`, `renderCalcVo2`, `renderCardio`

## VMA et VO2max estimés à partir du test Luc Léger · ligne 7832

Fonctions : `vmaLuc`, `vo2maxLuc`

## HISTORIQUE DES CAMPAGNES · ligne 7848
- Vue « une campagne, tous les pompiers »
- Vue « un pompier, son historique »

Fonctions : `chargerHistoriqueReferenceDistant`, `getHistorique`, `setHistorique`, `aDesDonnees`, `normNom`, `fusionnerHistoriqueImport`, `chargerHistoriqueDeReference`, `importerHistorique`, `cloturerCampagne`, `archiverCampagne`, `deltaHtml`, `deltaTempsHtml`, `listeCampagnes`, `ligneCampagne`, `lignesTriees`, `celluleEvo`, `renderProgression`

## MODE TERRAIN (saisie mobile, un pompier à la fois) · ligne 8080

Fonctions : `terrainStep`, `normaliserSaisie`, `niveauChamp`, `terrainChamps`, `terrainPompierCourant`, `libelleOptionTerrain`, `majTerrainProgression`, `renderTerrain`, `terrainMaj`, `focusPremierVide`, `terrainEntree`, `renderAtelier`, `vide`, `atelierMaj`

## MUSCULATION — 1 RM et charges d'entraînement · ligne 8222

Fonctions : `effetPourReps`, `coefBrzycki`, `rmBrzycki`, `rmPoliquin`, `polarPt`, `sectorPath`, `midArcPath`, `renderMuscuGauge`, `renderMuscu`, `generateMuscuPDF`

## SÉANCES EN GARDE — « Développer la force musculaire, quelques repères » (CNFPT) · ligne 8386

Fonctions : `animCoach`, `animCoachChoisir`, `animCoachHtml`, `exoMedia`

## FICHE DE SEANCE — nouveau rendu (pictogrammes uniformises, photos perso Cross Training) · ligne 8462

Fonctions : `getRpeRange`, `isCircuit`, `getMateriel`, `iconeMateriel`, `iconeSeance`, `classeNiveau`, `rpeGaugeHtml`, `animateRpeThermos`, `pdfRpeGauge`

## EMOM à 3 niveaux (fiche fixe, indépendante du générateur de séance) · ligne 8573

Fonctions : `renderEmom`, `generateEmomPDF`, `pdfSectionTitle`, `drawExerciseGrid`

## GÉNÉRATEUR DE SÉANCE — Livret des ressources, formation EAP2 (CNFPT) · ligne 8697

Fonctions : `showToast`, `tirerSeance`, `alea`, `choisirZoneExercice`, `getExerciceZone`

## Carnet de suivi (idee #3) : persistance des entrees RPE / charge de seance (UA) par pompier · ligne 8840

## MON SPORT (l'application de Christian, mise à disposition de la caserne) · ligne 8842
- effets repris de mon-app-sport
- rendu
- Participation du centre (administrateur) et point faible ICP
- Notifications poussées (elles arrivent même application fermée)

Fonctions : `sptMoi`, `sptEsc`, `sptCharger`, `sptMarquerVu`, `sptRevoir`, `sptReduit`, `sptEnterFx`, `sptSlide`, `renderProgramme`, `sptAller`, `sptFil`, `sptAccueil`, `sptCadre`, `sptChargerPart`, `sptCarteParticipation`, `sptPointFaible`, `sptCartePointFaible`, `pushDispo`, `pushB64`, `pushCharger`, `pushActiver`, `pushCouper`, `pushRegler`, `pushToggleJour`, `pushCarte`

## AIDE · ligne 9160

Fonctions : `aideEsc`, `aideMoi`, `aideBascule`, `aideBloc`, `renderAide`

## DÉFIS COLLECTIFS · ligne 9276
- rendu

Fonctions : `dfsEsc`, `dfsMoi`, `dfsTheme`, `chargerAnnuaire`, `dfsNom`, `dfsNum`, `dfsRythme`, `dfsIso`, `connexionReparee`, `chargerDefis`, `dfsStats`, `dfsAVenir`, `dfsVisibles`, `dfsDelaiAnnonce`, `dfsJoursAvant`, `dfsTexteAnnonce`

## SCÈNE DE NOËL : « Aidons le Père Noël à skier » · ligne 9394
- les gags
- Branchement de la scène de Noël : télé (à la place de la jauge) et onglet Défis (sous la jauge)

Fonctions : `SceneNoel`, `R`, `chaine`, `piste`, `taille`, `img`, `cielFixe`, `cielAnime`, `montagnes`, `sol`, `scintille`, `sapinsFixe`, `pisteFixe`, `trace`, `decorsFixe`, `fumee`, `skieur`, `particules`, `neige`, `bonnetSur`, `bonhommeNeige`, `lancerGag`, `dessinerBulle`, `feuArtifice`, `calque`, `fonds`, `image`, `noelImages`, `noelCoach`, `noelSceneHtml`, `noelBrancher`, `noelPct`

## SCÈNE « OPÉRATION GALETTE » (janvier) : le pompier couronné enchaîne les squats en avançant vers la galette · ligne 9563
- Rame en direct : le Sergent-Chef rame avec toi (page rame.html, rameur Concept2 PM5 ou SkiErg en Bluetooth)
- actions

Fonctions : `SceneGalette`, `R`, `taille`, `ok`, `fond`, `paillettesAnim`, `galette`, `couronne`, `pompier`, `fete`, `image`, `galetteImages`, `galetteSceneHtml`, `galetteBrancher`, `lienRame`, `estIphoneSansBT`, `rameCopier`, `ok`, `rameCarteHtml`, `renderDefis`, `dfsVoir`, `dfsCarte`, `dfsSuiviHtml`, `nom`, `bloc`, `dfsCopierRelance`, `dfsAdminHtml`, `dfsMesLignes`, `dfsAjouter`, `dfsRetirer`, `dfsNouveau`, `dfsModifier`, `dfsAnnuler`, `dfsSetTheme`, `dfsSetCouleur`, `dfsLireForm`, `dfsFormulaire`, `dfsEnregistrer`, `dfsBasculer`, `dfsSupprimer`, `dfsAffiche`

## PODIUM DE LA SEMAINE (régularité) · ligne 9971

Fonctions : `dfsLundi`, `dfsSemaine`, `dfsLibSemaine`, `f`, `dfsPodium`, `dfsPodiumHtml`, `bloc`

## AFFICHE FINALE (PDF, avec photo de groupe facultative) · ligne 10009

Fonctions : `illuPourPdf`, `dfsAfficheFinale`, `dfsTextePdf`, `dfsAfficheFinalePdf`

## COMPTE À REBOURS DU DÉFI · ligne 10078

Fonctions : `dfsCompteurDonnees`, `dfsCompteurHtml`, `dfsChrono`, `p`, `dfsCompteurTick`

## DIPLÔMES DE FIN DE DÉFI (PDF A4 paysage) · ligne 10121

Fonctions : `dfsDiplomeClassement`, `dfsDiplomeReglages`, `dfsDiplomeTexte`, `dfsDiplomeRang`, `dfsDiplomeMoustache`, `dfsDiplomeMedaille`, `dfsDiplomePage`, `dfsDiplomePdf`, `dfsDiplomeEditeurHtml`, `dfsDiplomeLireForm`, `g`, `dfsDiplomeApercu`, `dfsDiplomeEnregistrer`, `dfsMonDiplome`, `dfsTousDiplomes`, `dfsEnterFx`

## MÉNAGE (planning de nettoyage de la salle) · ligne 10252
- Bloc « aujourd'hui » : je coche ma mission
- Statistiques
- Grille du mois (saisie de la feuille papier, administrateur)

Fonctions : `menEsc`, `menMission`, `menIniDe`, `menIniValide`, `menTokens`, `menCouleur`, `menPastille`, `menDateCle`, `menSansAccent`, `menageMoi`, `menageChoisirMoi`, `menageChangerMoi`, `menageSelectQui`, `nomPourInitiales`, `chargerMenage`, `menagePeriode`, `renderMenage`, `renderMenageAujourdhui`, `basculerMaMission`, `menageStats`, `renderMenagePodium`, `renderMenageZones`, `renderMenageGrille`, `menageSaisie`, `menNormaliserCode`, `menageParseCase`, `enregistrerMenage`, `exporterMenagePDF`, `chargerCarnetSiBesoin`, `majCarnetUA`, `step`, `ajouterCarnetEntree`, `sparklineSvg`, `renderCarnetHistorique`, `zoneSelectHtml`, `catalogueSeances`, `majObjectifs`, `renderSeance`

## Matériel · ligne 10792

## Outil de suivi RPE / Borg · ligne 10799

## Tableau des 3 niveaux (séances de type Circuit uniquement) · ligne 10810

## Règles à ne jamais oublier + Repères de récupération (toutes les séances de musculation) · ligne 10910

Fonctions : `pdfLogo`, `chargerImagesPdf`, `generateSeancePDF`, `genererSeancePDF`, `checkPage`, `togglePPA`, `renderPPA`, `renderExport`, `copyExport`, `importData`

## PDF — zones cardio · ligne 11211
- Taux de participation
- Répartition des niveaux, avec les noms
- Résultats détaillés (uniquement les pompiers évalués)

Fonctions : `hexToRgb`, `tintRgb`, `cardioRows`, `generateCardioPDF`, `generateBilanPDF`, `age`, `generatePDF`

## EN-TÊTE · ligne 11394

## STATISTIQUES GLOBALES · ligne 11413

## TABLEAU DES POMPIERS · ligne 11443
- Interface : en-tête, menu du compte, thème, navigation téléphone
- Mon mot de passe (tout compte connecté)
- Gestion des comptes secondaires (onglet Comptes, admin uniquement)

Fonctions : `gradeComplet`, `nomGrade`, `galonSvg`, `afficherCompteEntete`, `basculerMenuCompte`, `fermerMenuCompte`, `majBoutonTheme`, `basculerTheme`, `infoOnglet`, `ongletsVisibles`, `ongletActif`, `construireNavBas`, `majNavActive`, `ouvrirPlus`, `ouvrirGroupe`, `fermerPlus`, `ouvrirMonMdp`, `fermerMonMdp`, `changerMonMdp`, `appelerGererComptes`, `chargerComptes`, `checkboxesOnglets`, `ongletsCoches`

## CONNEXIONS · ligne 11693
- Envoi du lien et des identifiants (email, SMS, WhatsApp, copier)
- Carte d'accès (image PNG) à envoyer par WhatsApp : emblème, lien, identifiant, mot de passe
- Visuels à partager (WhatsApp) : session ICP et carte de résultats individuelle

Fonctions : `chargerConnexions`, `quandLisible`, `jour`, `badgeConnexion`, `nomPourEmail`, `renderConnexions`, `renderComptes`, `genererMotDePasse`, `lienAppli`, `ouvrirMessage`, `ouvrirEnvoi`, `fermerEnvoi`, `chargerImageCarte`, `rectArrondi`, `genererCarteAcces`, `cartesAccesPDF`, `scanConnexionDirecte`, `afficherCarteScan`, `fermerScan`, `diffuserImage`, `lignesTexte`, `baseCarteVisuelle`, `pilule`, `versBlob`, `genererVisuelSession`, `partagerVisuelSession`, `genererCarteResultat`, `partagerCarteResultat`, `partagerCarte`, `envoyerAcces`, `sauverCompteExistant`, `ajouterOuMajCompte`, `supprimerCompte`

# rame.html : 10 sections, 61 fonctions

## RENDU · ligne 117

Fonctions : `appliquerQualite`, `redim`

## DÉCOR · ligne 143

Fonctions : `toon`, `contour`, `fabriquerBateau`

## Le Sergent-Chef en 3D (style cartoon, contours noirs), face à la poupe (+z) · ligne 170

Fonctions : `M`, `seg`, `rot`, `chaussure`, `texSillage`

## PERSONNAGES MODÉLISÉS (Blender, avec squelette) · ligne 260

Fonctions : `contourMat`, `habiller`, `viser`, `chargerPerso`, `poserPerso`, `choisirPerso`, `texGoutte`, `eclabousser`, `panneauTexte`, `fabriquerPhare`, `fabriquerIle`

## DONNÉES (simulation ou PM5) · ligne 362
- PM5 Concept2 en Bluetooth (service « rowing » du PM5)
- Diagnostic Bluetooth : montre tous les appareils, puis la liste des services de celui qu'on choisit

Fonctions : `simuler`, `decrireErr`, `demanderMachine`, `etatBluetooth`, `journalHtml`, `messageBT`, `connecterPM5`, `connecterFTMS`, `lireCrossTrainer`, `diagnosticBT`

## SERGENT-CHEF · ligne 502

Fonctions : `ditSergent`

## LES TRUCS LOUFOQUES · ligne 508
- 1) Le camion de pompiers flottant : il croise le bateau, gyrophares et pin-pon
- 2) La mouette squatteuse : elle se pose sur le casque, il faut accélérer pour la faire fuir
- 3) La douche surprise : immobile 10 secondes, une vague l'arrose

Fonctions : `bip`, `pinPon`, `plouf`, `cri`, `fabriquerCamion`, `toile`, `fabriquerMouette`, `teteMonde`, `douche`, `loufoque`

## ANIMATION · ligne 604

Fonctions : `demarrer`, `placerPhare`, `fmt`, `boucle`, `ease`, `poser`, `deuxOs`, `ikMembres`, `animerRameur`, `majHud`, `finir`

## COMMANDES · ligne 715

## EN DIRECT SUR LA TÉLÉ DE LA SALLE · ligne 729
- côté téléphone
- records (table rame_resultats) : record du centre et record perso sur la machine et la distance choisies
- côté télé

Fonctions : `lienPage`, `qrHtml`, `diffuserPret`, `envoyer`, `esc`, `afficherRecords`, `chargerRecords`, `retourAttente`
