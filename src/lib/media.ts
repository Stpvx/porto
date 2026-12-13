/* ------------------------------------------------------------------ */
/*  DRIVE MEDIA REGISTRY - Stephen Jonathan Onggowarsito                */
/*                                                                      */
/*  This repository ships ZERO binary assets. Every photograph, design  */
/*  piece and poster streams straight from the owner's Google Drive     */
/*  (lh3.googleusercontent.com), and every film plays through the      */
/*  Drive embedded player. The repo stays lightweight - a few dozen     */
/*  text files - while all 2.4 GB of source media lives in Drive.      */
/*                                                                      */
/*  Requirement: the source Drive folders are shared                    */
/*  "Anyone with the link - Viewer". Full ID map: docs/drive-media-map */
/* ------------------------------------------------------------------ */

const DRIVE_IMG = "https://lh3.googleusercontent.com/d";

/** Image served straight from Google Drive, resized server-side. */
export const driveImg = (id: string, w: number) => `${DRIVE_IMG}/${id}=w${w}`;

/** Auto-generated poster frame for a Drive video file. */
export const driveVideoPoster = (id: string, w = 1200) =>
  `https://drive.google.com/thumbnail?id=${id}&sz=w${w}`;

/** Embeddable Drive player for a film. */
export const driveVideoEmbed = (id: string) =>
  `https://drive.google.com/file/d/${id}/preview`;

/* ------------------------------ registries -------------------------- */

const PHOTO_IDS: Record<string, string> = {
  "ph-bokeh-night": "1xPdNRbEdaaAmG4s2UHXQiOBmtQum8kNs",
  "ph-cafe-lights": "1DeCZTrF82KQbKSAE4_wCnZM4qtOvRh4O",
  "ph-lantern-group": "1lmbLub8xfHC9JKhS1Xp-ueml2YPSgN5q",
  "ph-lantern-stairs": "1d_8rk9Z0OkF6ZU01u_NGcYGneysP1_Gi",
  "ph-night-table": "1sYf9JYky7MprS4-6Zaii-YMUFLuXI7iU",
  "ph-florist": "1R9S1nR89QnbHF7DqveyEwHS08WrTE9cw",
  "ph-heha": "1qwBplD6uoTQlG8RuTWjGMD--ukH9tdlF",
  "ph-window": "1r-aBz_nBY_hrwZ2KYuNunENKMmP8PRcu",
  "ph-volcano": "1-VWAUCn6vkRyzBrkj-sELrzuJEUoMn7W",
  "ph-jeep": "1NGzQJT-OSMcEWa5NWWxZZBvoMULyFpRd",
  "ph-hillside": "1C_2_DTackb7Xhp6B0o36hIlItD9sa9h3",
  "ph-cliff": "1KxyeuqezvTYJW9NGocP44YG_HHf3xRRh",
  "ph-lizard": "1YoHl7VbM0R8Lb8OMGK2nkS13hej3iKp5",
  "ph-birds": "1QYz_ipMqvyCmqntP8E29-ZpS3e5bEZtJ",
  "ph-meerkat": "1R15uuTTNrxmGtYjdV_hn4h4wVTFtLGr4",
  "ph-antelope": "1BK6xrPytL6iulexi1EMULLOnLUmKbOLk",
  "ph-alpaca": "1coFbx7MddkuOeHk4zobhMbwPaLCcw8ed",
  "ph-hornbill": "1r73zx--He5DD7kWRMBg-wpN7_AkxoVKV",
  "ph-food-bowl": "1MUcCZmKhFGnVbQ2Pvj5eTnfIKxoMuMj-",
  "ph-food-moody": "1z_b7906pRLEcBE2K7n0ZR8BPsdqnoJiB",
  "ph-food-bag": "1zMrE3wm7JnaPzJA2mX4bm-u7mcckCeJD",
  "ph-food-wrap": "18O47caaPyQMbGJeWZR2PaUmaKmH13BLJ",
  "ph-food-flatlay": "1cLUl5flXIwwUTMcJZxL49WTsWELtWxhW",
  "ph-food-fillet": "1eSDnaFel0JlEB29uXxdbeJKvzH7rgVjn",
  "ph-corridor": "1Patz6uEH-tCnGu9owR97RTjVo30TpbYJ",
  "ph-building": "1kEUn-iuMRgHZc3aWVaMWheiMtyhTTg1E",
  "ph-stairwell": "1cdEsvMhmwuo6eXsp9w7UnX_XHKm96K-8",
  "ph-lake": "1n04cEpqanuprItlOotbCpTP_ycbBCvie",
  "ph-rooftop": "1dG0Vcos8xydkN3_rMqLCx7-P2BsTfW3e",
  "ph-glass": "13Mg6NWOYIvOvxNOGwQmAb9preBK_lh3p",
  "ph-mirror": "1Nzz3bcrOWljGgY-rlfnkcs8LpekkvUL9",
  "ph-tunnel": "1cexoHpXzsdjfowGiwad91OnK9KM1w8AB",
};

const DESIGN_IDS: Record<string, string> = {
  "porprov": "1tNSb8T2AO8k7EMNPeIzbfRAUDqFzTaYR",
  "bungtomo": "1w5GukMsQDjMvMhK8ebJTjv3hJuWVQM9C",
  "benteng": "1IRckNX2TvymSzSFWDGeWx-euI20zkee8",
  "mangkujiwo": "1QTUrh_rRnMyJy5FDYHsWQBmWlwZsb-ws",
  "ntapzup-logo": "1uJPHQVMkf9g9uIOAQaslef7WbZEceDfp",
  "mentor-logo": "1_iynlxo6qk1C1xF7OcH3c_pCsTPs-oCs",
  "esport-logo": "130suR79I0PX2gndgY50fZQpmmFIIt95J",
  "beatsgroove": "1XVLetKAF5XjBpNfW0lmEsNIKbK_Bj6gq",
  "stpvx": "1rplHBbdEy2OzUYn738fZ2K81yrSbsEeh",
  "vemect": "1w-c-S6IkhTvq9UqS8y-pz3bZN9gOaAAF",
  "kitakita": "1jEDlkEA-a0ggWDn2xdHTsyrDzjv3vku0",
  "tee-saitama": "1jCJUnvLurnc_VBgtXaEJXwGWoFVS4m6W",
  "tee-zerotwo": "1RmKL8vn6p5N6thtoGTFs6wtCMJfx7Q4c",
  "tee-kuromi": "1B14dPLzcxGPV1dhwnbxY_JNi_EBoL6Pv",
  "tee-marine": "1qLOOTK7taV_hmjI54MQanz9Er_uW6JIy",
  "tee-aether": "1hQz50-yqVtoK3CIUD0SsQ9t_t0sLSSVy",
  "tee-croc": "15B3hmIskgs_zq8eXLkMZnvsuTY2HJwGT",
  "tee-fantastic4": "1DS-sTdBkyqckdwpd1NY50kY_uXO0_Q_e",
  "shopee-saitama": "11uJ5ZfkKUEedL9OX0k_omNZufkrrOmVl",
  "shopee-zerotwo": "1Q8gpcxcl7YdU_8w1ECSeZ2QPLIf-LVWX",
  "shopee-kuromi": "1yuAyw9WVKm8BZToJcP_y6fn41vKDyUKk",
  "shopee-croc": "1KO_L-DzpsS1-6fGr5qA0srC4tIo3ncyV",
};

const PROFILE_IDS: Record<string, string> = {
  "portrait-gemini": "12LEMCbDXlbhIPuoAd0kKxGpMVbmZv-Iq",
};

const FILM_IDS: Record<string, string> = {
  "ntapzup-teaser": "1JibM5IYQWZOfQJCMIXPgPhGWAMxpzea2",
  "ntapzup-fantastic4": "1xPvMxTtTymLBOlk78wX_xWue8_SLNqCd",
  "food-ad": "1nbfiufzUaqXX5qK-OZk-HiSZmipwNSSH",
  "machazen": "1lMEHO8qhIibh3eIcoxZn8qNe-mdLMdHu",
  "minecraft": "1MqltLnr1XT7N599JWc1j5mW8wIEBoQ5l",
  "backrooms": "1XgywM9kmwMji5hgmNkULNxXBzo_tiY42",
  "tee-process": "1AEOMvctx_LeHv2nn1Vxd88buladWHtID",
};

/* ------------------------------- helpers ---------------------------- */

export const photoThumb = (slug: string) => driveImg(PHOTO_IDS[slug], 720);
export const photoFull = (slug: string) => driveImg(PHOTO_IDS[slug], 1600);
export const designImg = (slug: string) => driveImg(DESIGN_IDS[slug], 1400);
export const profileImg = (slug: string) => driveImg(PROFILE_IDS[slug], 1000);
export const filmPoster = (slug: string) => driveVideoPoster(FILM_IDS[slug]);
export const filmEmbed = (slug: string) => driveVideoEmbed(FILM_IDS[slug]);
