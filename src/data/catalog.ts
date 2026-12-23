import { CategoryItem, Product } from '../types';

export const LOOKBOOK_ASSETS = {
  hero: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDhsDE-a4ChHKniOaaSNcJGPUiAdooTqSGn6fs5OmpH-pIThHIJWCHdhMMsW3NDq6O1MsCGlsibX93KZfnQmsKII5u1P6V1rGrn0cbJWU3bzLFDYaEkDTzK61-AtJhX0daktTP2p3VEEGsNsGI1jL0GTXj_Oo6g_Ic5V7Z8dPfTtmn8mbTQ60ezZUmB5bWeNAhKioDnbb2BOvxuHdMPIbymFzKG1Ll1gUbRL1p5QS03fyMngE3KuDmTpGXK9wbwSXQ9ieLQzbKN4vg',
  editorial1:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDjT8Yi2sesfMugzSPwC2ObE0tGGPcdSRc-qH5uSTeIwN9n7fN-C9Kww-kbi0cAEK0Swc2vufkOyFs800ecT0kAQcD5_r_7W-076YQZ-Cp6fMb9So3fOpUkq_Sc1445QxNR6oCn6V6yf5ZOorFaQjDvXeCIiQxuzWFVYilA-ge7QA2b1-M7eARcfDTGnngddVpTQPuG-STk8NvmpQi57GNLAgNAnZkFrgX8UOzS9ljZOKlOFbI264Jf7yf-jXE2fTDNjN5Hpi4t98k',
  editorial2:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuB3qwjL2PuB2ZO_9Bh-m0J3PSRBVhmxsw-Xlhfzb57zurw9NZbsHXwrpaDtxPzij28CCUTaF7j2hIj-tScbOY9oSZRoKo47Go6clWeidbYUf7Tu5g3_lCd-mKioWqdZ2oUkiSVX1RZTxl9WKj-AJqmIWwLTCv9n5g_Ypzr10XitLOwAu-ugwJ_pZvrQqkamydJitPn5ZHbPRNOKCroUI9jsguKBrrnpZoebRRhjHpM7NY3MLTRDORDmEyZO-SG9I-YaHcsr-zga17c',
};

export const CATEGORIES: CategoryItem[] = [
  {
    slug: 'dresses',
    label: 'Dresses',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBSJaVdU-Yp97KUrtuZAJRDERnslbMVGlbp8zpr_G8zwHIPrt5ccB9J5a0gIBFUpCOwTCeCuFTNit5FJPVRPJLnCcFE2ZhQwQz_-fSdHYCsF2eXEwZJpzXx5f6dztor6bfY9zvvLtsMx5AlWbemtHuNxHdQSfgNmyrGWKF-97ZLTY7KBViyxUNOt3ODHGXHyq3ryned5e3k78e-4Zr_pvYUtxDsyDJAo2Wv-wz4eHdXPTf-6gAIoQaWYeU25PSPhyojMZYSJnsnW50',
    alt: 'Minimalist silk dress thumbnail',
  },
  {
    slug: 'outerwear',
    label: 'Outerwear',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBUBUxvThoefWN2gPYiWDSUVwokFjbnw1OaSO7-JFyrj6PBdMLX4vtex30RsetAJ33Hgug6GTXrZ1QuH6GFva7AX4xHjEQGBs71gZ5oMJcnEILxd46fbk51iNVkrUSLkgR6vKkzeTi9dsKSXi3vRsc9439uMXjT4biUThN19HZHeNIPMQo9d_U6Kov5SgCLZPnkMYm-HHpYE79N8V61kWfgLjg1MJJSxSbzFIGx0Myg4yeeL-2V_m0FrjmK14z1K58j0Ey-i-GUAH0',
    alt: 'Structured wool coat category icon',
  },
  {
    slug: 'accessories',
    label: 'Accessories',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCvypu-dUEgyEQDjmoIHiZHXWIcRknTm4T6sX3Y15QSnLf3O7S25C2so7BIf1azOZd49kD3O2mtRATxlX7uyNq7t0pKXoI1QsawCyl5FIYS76Xo6hQsq6_YwR1qevGsh9lSo_27obp4j5LnXJi0dPo72hmCKY0-q1iTecf_CXaNFIbvQ0gZb51lBjB6dswFbjiEDV2QcgM-Xy0uYz_70_VWSgjyk9gnx-XXoviiuaLG3z9Gd6Vz85Jt51zb3zWkRIgx6T0z-ZKqSiw',
    alt: 'Modern leather accessory category icon',
  },
  {
    slug: 'footwear',
    label: 'Footwear',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuA8gTjOiUwNyQHIsxe0D3ih0eaNX5uRlhH8ftYAN-pDLswu9pH7KgOpg8BvEJEM5TSCOqmQlnvIODJozzgFa8kk1kJHxRLkrztjT909YM7nsptBs5-Cp5c9TAtuGGXo_NSgTOShfV0c3F03foAU2gio_Ecnznt4t2-nQwQODl3_tyhu8IShAlwNnrUgMFGT3KAbbkaN7Uyf6X3-Bf_QE6qocuJEZb-Rm8BuMLI2lAU-TqL5ssjSiwdmUFTO-RUODKK-a5cMrhlRnbk',
    alt: 'Architectural footwear category icon',
  },
  {
    slug: 'tailoring',
    label: 'Tailoring',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAHTvRRfbvpwtA4ReXlzPxxvFjHmYaf9zvuGIfr2p-bx4tH6teC6bITpsjpxh7zUnnjtHqEvJPD_5KB9Qob1nKyr-q7bXkE2MhtbeEiNx4XYvFvV4sueAN3DADhdgx6p20v8FuWZ32kq5YnS5F5ZWQlnASbIo91dQ4lojECnHiPTV6Q44SoE6E9-qcjEMZkbuhjpemMuxRPPj69B9h2MiouMV5vqJDvMQ5naTeqVYfnhFWBTTrpZ0iS7fnGmNZRg2pNETShvEZe8FA',
    alt: 'Sharp tailoring category icon',
  },
];

export const PRODUCTS: Product[] = [
  // Featured Collection Listing (exact 6 items in Collection_Listing.html)
  {
    id: 'archival-trench',
    name: 'The Archival Trench',
    subtitle: '100% Virgin Wool',
    season: "Autumn / Winter '24",
    collection: 'Collection 004 / L’Essence',
    price: 1240,
    category: 'outerwear',
    fabric: 'WOOL',
    fabricLabel: '100% Virgin Wool',
    color: 'OBSIDIAN',
    colorLabel: 'Obsidian Black',
    origin: 'Biella, Italy',
    sizes: ['XS', 'S', 'M', 'L'],
    defaultSize: 'S',
    description:
      'Cut with generous architectural proportion from double-faced virgin wool. Extended raglan sleeves and concealed horn closures create an unbroken monochrome silhouette suited for transitional seasons.',
    sustainability:
      'Woven from RWS-certified traceable virgin wool in a solar-powered mill in Biella. Unbleached cupro lining reduces water consumption by 40%.',
    care: 'Specialist dry clean only. Brush gently with a soft garment brush after wear and rest on a wide cedar hanger.',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuApYsvpdRsRuz-CYxlD8bddEP4LDufTAE72JrWLoyMcwX9qz0pmIGHJKxjb4zOio8USQ_HAfaU8tBrxAqI1rdXVhLN1Ac6zZSoyyjTx_ScDvX1IuiGKpKEPewHuDPPi63JxY4U1RgoUEDloXbH9iv6IpdmFUoKruL1--M6NUud8DydhJ15Y8SOwDAaV0BFZZT_tQFxMJIVfil-2ege9S1BUC2pamtu06b7PhYYP4gOTVTIk_f_hQFkRJTxWHNOjNWTnMl6f9Usc8Gk',
      LOOKBOOK_ASSETS.editorial1,
      LOOKBOOK_ASSETS.editorial2,
    ],
    aspectHint: 'portrait',
    grayscale: true,
    featuredInCollection: true,
    relatedIds: ['void-trousers', 'leather-obscura', 'strappy-heel'],
  },
  {
    id: 'structure-top',
    name: 'Structure Top',
    subtitle: 'Sculpted Canvas',
    season: "Autumn / Winter '24",
    collection: 'Collection 004 / L’Essence',
    price: 480,
    category: 'tailoring',
    fabric: 'CANVAS',
    fabricLabel: 'Sculpted Organic Canvas',
    color: 'MONO',
    colorLabel: 'Charcoal Mono',
    origin: 'Paris, France',
    sizes: ['XS', 'S', 'M', 'L'],
    defaultSize: 'S',
    description:
      'Engineered from densely woven cotton-linen canvas with internal French seams that hold crisp volume away from the torso. Finished with an invisible rear zip for a seamless neckline.',
    sustainability:
      'Constructed with GOTS-certified heavy canvas milled locally in northern France. Zero synthetic interlinings are used.',
    care: 'Dry clean recommended. Steam lightly inside out on low setting to restore sculpted contour.',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuA0Oa5NwuxNmtGKYk7WaR0jE8K3b9rTqYrn1yO9TjTsCHOjLPPLuhtmeAx83GWzo-4tQdxQMexMSuwX4TakbQkoWBZSbmyaazwZ0_E7T3cLvpx1U_90Z137oSKwsRiDM_inKTKkh8OJNqypa9XDVzcQopGQ5NBiBGMS_FVheA9Td6k-7uYYFCVHQZdVcSUX5nvlbZk2mO8Z7i7THNzjbZKf1g-7dNl9i6DsGtFE7X0oUiE8HxQvecuCuk4emIU7Cwg0jvfNzaecQ3w',
      LOOKBOOK_ASSETS.editorial2,
    ],
    aspectHint: 'square',
    grayscale: true,
    featuredInCollection: true,
    relatedIds: ['void-trousers', 'helix-earrings', 'vault-clutch'],
  },
  {
    id: 'silk-narrative',
    name: 'Silk Narrative',
    subtitle: 'Mulberry Silk',
    season: "Autumn / Winter '24",
    collection: 'Collection 004 / L’Essence',
    price: 390,
    category: 'tailoring',
    fabric: 'SILK',
    fabricLabel: '100% Mulberry Silk',
    color: 'CHALK',
    colorLabel: 'Alabaster Chalk',
    origin: 'Como, Italy',
    sizes: ['XS', 'S', 'M', 'L'],
    defaultSize: 'M',
    description:
      'A luminous architectural shirt crafted from washed mulberry silk twill. Elongated French cuffs and a concealed placket preserve calm vertical geometry.',
    sustainability:
      'OEKO-TEX certified silk dyed using closed-loop mineral pigments in family-owned ateliers beside Lake Como.',
    care: 'Dry clean or hand wash gently in cool water with silk detergent. Dry flat away from direct light.',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBDkbqTiGSEkIJBW6ECqef_6Z3OuFgVCC0k7y4Tfvu-hz5mSaCOENt8k_nxOV_AZuRkNk91e2dR-kdci75hV87nQNijLAZk_w4qbJmGZmjwDEi_3n2GmP38uqiGLpHR3ZXnA9daZdTTYBWa2dhOoJHpkEeQ7o9QKzrn0R58T3mSWaHZsZj3zbc8RUv-1Fr0lhL_Cvp6NZtVzWrd6ABZcDJCXrcDycc8pczCrsCMecwBX2ACtv3xSM0s5c-9jO7kCr5i8mtHiYyk5kI',
      LOOKBOOK_ASSETS.editorial2,
    ],
    aspectHint: 'tall',
    grayscale: true,
    featuredInCollection: true,
    relatedIds: ['void-trousers', 'archive-clutch', 'strappy-heel'],
  },
  {
    id: 'void-trousers',
    name: 'The Void Trousers',
    subtitle: 'Relaxed Fit Cotton',
    season: "Autumn / Winter '24",
    collection: 'Collection 004 / L’Essence',
    price: 550,
    category: 'tailoring',
    fabric: 'COTTON',
    fabricLabel: 'Japanese Compact Cotton',
    color: 'GRAPHITE',
    colorLabel: 'Deep Graphite',
    origin: 'Tokyo, Japan',
    sizes: ['XS', 'S', 'M', 'L'],
    defaultSize: 'S',
    description:
      'Wide-leg pleated trousers tailored from tightly twisted Japanese cotton gabardine. Designed to puddle subtly at the ankle with clean architectural movement.',
    sustainability:
      'Produced in small numbered runs to eliminate deadstock. Uses organic cotton yarn with natural water resistance.',
    care: 'Gentle cold dry clean. Press creases sharply through a protective cotton cloth.',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAXlheGTbu06nZmepHQ61V6IxJzgPpd-NXwoRDLeVijIIwZerqhTn5Z5V6VamlDanAWUVap1gkaIouPcglUpzfs5K72ePweUdvNclbQavmb8ui5nJbSp1NKclVawfcDFO0OXqfFREr5p7vLj73hCfgQ-d1K9rCov5Kdw6qAwFREaA0c4sSHvm8OiXbcNFU_IM8b04n4DKfcVuUCY8fPkge10g1jm4Qc1zvx9FK0yDtR8OMIY4I_vMpTRPSzvMfBIQGuyZ61nJ_pnxc',
      LOOKBOOK_ASSETS.editorial1,
    ],
    aspectHint: 'landscape',
    grayscale: true,
    featuredInCollection: true,
    relatedIds: ['structure-top', 'archival-trench', 'strappy-heel'],
  },
  {
    id: 'leather-obscura',
    name: 'Leather Obscura',
    subtitle: 'Calfskin Accessories',
    season: "Autumn / Winter '24",
    collection: 'Collection 004 / L’Essence',
    price: 210,
    category: 'accessories',
    fabric: 'LEATHER',
    fabricLabel: 'Full-Grain Italian Calfskin',
    color: 'OBSIDIAN',
    colorLabel: 'Matte Obsidian',
    origin: 'Florence, Italy',
    sizes: ['OS'],
    defaultSize: 'OS',
    description:
      'Hand-burnished calfskin belt and small goods series featuring brushed ruthenium hardware. Unembellished geometry focuses attention entirely on grain and tactile weight.',
    sustainability:
      'Vegetable-tanned leather sourced exclusively from LWG Gold-rated Tuscan tanneries as a byproduct of the food sector.',
    care: 'Wipe with a dry linen cloth and condition annually with neutral beeswax balm. Store in the supplied cotton dust bag.',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBrVpztCumLNBoAItFeOmuvk3f7I9J7dI2Cux0WS_1EFfYkjVp0UtaExlIar94q8V-FGB6tOgevReYSv3Tw-fWRO30TuLHGiWE3_enU1Wjm5JHhVwN9i9Oj89-NkWYO3mQlYedFWSGhb-IiP7mIOZBk-LwPP7dGN0KKM26wZ5x2wf0bkOONtcbrvcCXfeeBOClKdyr-uJUsd11xSzJiLjW6rLeaU0I1BgtItEI75tP-UCkkHBb5IQaLmhkdDi7Sk34iHShzuhCJ3mU',
      LOOKBOOK_ASSETS.editorial2,
    ],
    aspectHint: 'square',
    grayscale: true,
    featuredInCollection: true,
    relatedIds: ['vault-clutch', 'helix-earrings', 'archival-trench'],
  },
  {
    id: 'linear-layering',
    name: 'Linear Layering',
    subtitle: 'Seasonal Set',
    season: "Autumn / Winter '24",
    collection: 'Collection 004 / L’Essence',
    price: 890,
    category: 'outerwear',
    fabric: 'WOOL',
    fabricLabel: 'Merino Wool & Silk Blend',
    color: 'MONO',
    colorLabel: 'Slate Monochrome',
    origin: 'Milan, Italy',
    sizes: ['XS', 'S', 'M', 'L'],
    defaultSize: 'S',
    description:
      'A harmonized two-piece architectural layering set combining a longline fine-gauge tunic and cropped draped shawl. Engineered to transition effortlessly between indoor stillness and winter streets.',
    sustainability:
      'Spun from mulesing-free Australian merino blended with recycled Italian silk waste.',
    care: 'Dry clean only. Fold flat in breathable tissue to preserve knit memory.',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAnqpDt0A4LrUz4DUFet98zPoD70Dy2Rukt5Pw8piXcwEdcie42Vc3gTZvUeO2Ud9GPLeP47DBwvRYjjnsJ2HqrUVBMud2hr038w_TpNfKkN4nrqf6_gQ39gxnBglwAEO_yjeZfIp6UsWm3rcSTwMtuC4jWfivJyQ-hSHWaLmjFTxQl0vAXDyAms-NVeyRhs_IvpKHy2fS3HLxoj2nh_5jFoVMiO62Crw6C-iXTRGGn7Z-CUsMfIVMYPFznHXK0hoESmYFPS9kEaTA',
      LOOKBOOK_ASSETS.editorial1,
    ],
    aspectHint: 'editorial',
    grayscale: true,
    featuredInCollection: true,
    relatedIds: ['void-trousers', 'strappy-heel', 'archive-clutch'],
  },

  // Hero Product Detail (Product_Details.html)
  {
    id: 'fluid-silk-slip-dress',
    name: 'Fluid Silk Slip Dress',
    subtitle: '100% Mulberry Silk',
    season: "Collection № 04",
    collection: 'Collection № 04',
    price: 890,
    category: 'dresses',
    fabric: 'SILK',
    fabricLabel: '100% Mulberry Silk',
    color: 'OBSIDIAN',
    colorLabel: 'Noir Silk',
    origin: 'Milan, Italy',
    sizes: ['XS', 'S', 'M', 'L'],
    defaultSize: 'S',
    description:
      'A masterclass in minimalist draping. This bias-cut silhouette is crafted from 32mm heavy-weight mulberry silk, designed to trace the contours of the body with a liquid-like finish. Featuring delicate adjustable straps and a raw-edge hem.',
    sustainability:
      'Our silk is OEKO-TEX® certified, ensuring no harmful chemicals are used in the production process. We partner with family-owned mills in Lake Como.',
    care: 'Dry clean only. Store on a padded hanger to maintain the bias-cut structure. Do not steam at high temperatures.',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBPeOLVpYX8AArLWueEhfJVXNpbQaz7kstoCrEOxqvSOtHitciOf7rh0XTkmGBfng81LbBwyNI8nN6Uwjeigmj54y6GXi7lVrideJOLvJooqBZC8YT6oOzO5KfxGa0IlW3mL_sKfrR-lvZwvaiDEJDWDVNxvm-i3u4sTWnARr31MgbskTWV580j6jkuSF4sfoVgHt2w7pyK3gBg5mOwinrDZYriuNtOI3J3N-1_Gnk2qZ3v07OWrSdrGFvceJeL6SPVjAIau24uRzw',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBpkKP_ZyaC5JOQMv4yCwUSrEzhHCgMG37K30xI8JFAPwYTZD2xxmiLgWlWWrF-NnTx5U9a7eHZz3iGmYO5oO5HnaPUusIXeMD9YaJIfRfvbvzOPzpkiPaoLCYmdsQMpu_oCd_hATlq-NJRg-8PI6-Zhn2eHWo0tXc-hC8Zp4odTW9BEY8RbcH8Rb_VCM0XGctYPk2TLprbi3sa6AWOOCaVa2kXe92kAjtuMyB02Qmgh54vj-Z3D5a6i-a_Fdx4_VCryQ4qeTwqPfM',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDxYlaab3avIwOron6RYsQWyEAQGr6S6m1kFgCw1S2P0PMrPybqeHOa-EnB2WfuZ8AWVax5-XUxx8eVrwMCF9jxlOtuJAm-Bm31FpnR_oXSvxTTfydUKPhAJy6oWql9z2rU1lm3OD-m1ZxTB5g6k3o6tp6A9tagt_Fg4cm-C9iOplDZjyS9KjK8nuUmKIYnyij84f3eua00d1twlHUsUPqOvpibFIIGpkLMDylWIYf8hBjbrRE-2BYxUnbMTTc6AY3rcT-t5XCVkWk',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDSepdBKduIBWbgmYmBidKet9Ucwyaq0LGkg1x9n-By8WHSM0-aPhg1rwFj_1Y7_NRAFPg1iqnHLUDsQrBO-Z95LPLDNy_foa7M88HL9SGgY3v3DjOe8yKlvMpy8CkMPYXHqnn-rZ3XcZNJ9gsOvCQd4nKrgCnv6fN04w7tqdEATVl5aHKo8mGExaK-9BJFdb5lBF1L9CyJOoQlLmhMV3PF2u-xI9uw8tz7y7g65KFeULrIN9I5PatJNZOXm2toQQzfO60I6wA0Wy8',
    ],
    aspectHint: 'portrait',
    grayscale: true,
    relatedIds: ['strappy-heel', 'vault-clutch', 'helix-earrings'],
  },

  // Related items from Product_Details.html
  {
    id: 'strappy-heel',
    name: 'Strappy Heel',
    subtitle: 'Architectural Calfskin',
    season: "Collection № 04",
    collection: 'Collection № 04',
    price: 420,
    category: 'footwear',
    fabric: 'LEATHER',
    fabricLabel: 'Italian Calfskin Leather',
    color: 'OBSIDIAN',
    colorLabel: 'Black',
    origin: 'Veneto, Italy',
    sizes: ['XS', 'S', 'M', 'L'],
    defaultSize: 'M',
    description:
      'Minimalist evening sandal balanced on a sculpted 75mm architectural heel. Slim tubular ankle straps secure the foot with barely-there grace.',
    sustainability:
      'Crafted with chrome-free tanned lambskin lining and sustainably sourced leather soles from family workshops in Veneto.',
    care: 'Avoid wet surfaces. Polish gently with a soft dry cloth and store with sculpted shoe trees.',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDUa8Fu2pirc21alV0kkll4JTC40cGCnw0R0lD7k_-HsA2nh2k13E2KyefEiT0Zd_ziUQV9MUizb_5FHh3DB9FNZknNjgBZOaWqzwlbjZqy171-6RR5WPBfoizFR5ieFmMM3fQqEVYQbn5jfNegF4s-OV3aPsgAcPoCyO691SyCdLb4ePWzBOlOR_5VSCq9dfZkI8NK4H4Go-61c2Jcj-H3y3R7A1h858ASGCDQzK8K-R_CLWq2WBVgb0AFiUGZG2pgX_sVFlISjLw',
    ],
    aspectHint: 'portrait',
    relatedIds: ['fluid-silk-slip-dress', 'vault-clutch', 'helix-earrings'],
  },
  {
    id: 'vault-clutch',
    name: 'Vault Clutch',
    subtitle: 'Smooth Box Calf',
    season: "Collection № 04",
    collection: 'Collection № 04',
    price: 1250,
    category: 'accessories',
    fabric: 'LEATHER',
    fabricLabel: 'Structured Box Calfskin',
    color: 'OBSIDIAN',
    colorLabel: 'Jet Noir',
    origin: 'Florence, Italy',
    sizes: ['OS'],
    defaultSize: 'OS',
    description:
      'An understated evening clutch shaped from seamless box calfskin with a hidden magnetic frame closure. Lined in soft suede with a discreet interior card slip.',
    sustainability:
      'Assembled by hand in Florence using archival pattern blocks to maintain under 3% leather offcut waste.',
    care: 'Store upright in dust bag filled with acid-free paper. Keep away from direct sunlight and heat sources.',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCrWKCDpYrQY5Y7xe2byqE9mqOxrNaH1XtNMSzh_Xi0XARmUiKjkHskAPUjweDZa0UM7yAOouBh1kekBYosEf55vumCopVrk352BLZGvz9eZzsrCLgMwb7zwYEyqq6U5Dec6A5ld5RY27r55Tu_R94pH1YWe4XTNMy6zYvlqlImuh_X0qZ3t_wajzH1UIGWgyjIcAegb73Q8p3uPvlu9IoOwMNj_8vt7QTM0dTbiRI9demAzK2WLy9hK-1tv_mNJK3wxzAIdcFHGp0',
    ],
    aspectHint: 'portrait',
    relatedIds: ['fluid-silk-slip-dress', 'strappy-heel', 'helix-earrings'],
  },
  {
    id: 'helix-earrings',
    name: 'Helix Earrings',
    subtitle: 'Sculptural Gold Vermeil',
    season: "Collection № 04",
    collection: 'Collection № 04',
    price: 310,
    category: 'accessories',
    fabric: 'CANVAS',
    fabricLabel: 'Recycled Sterling Silver & Vermeil',
    color: 'CHALK',
    colorLabel: 'Warm Gold',
    origin: 'Paris, France',
    sizes: ['OS'],
    defaultSize: 'OS',
    description:
      'Fluid spiral silhouettes cast using the lost-wax method for effortless lightness. Mirror-polished curves catch ambient light subtly around the jawline.',
    sustainability:
      '100% recycled RJC-certified precious metals cast in a Parisian studio.',
    care: 'Remove before bathing or applying fragrance. Buff gently with a jeweller’s polishing cloth.',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCrELrCmyNDCC7YEA2Sm9L-Yfore6rKn2vzEnwixIwR8vLXAsInPPl-HaFyZ0FNr2TgqNKdCXT81ok7BXrzjwNE94XVApkZbpWQqjw1AriPkQmFOE_MQ8fYloAHOXsnSGky4IUSnOkFh6tNOmrorkjmsk9296TXAnCh5JY8OZIt2aWfarsaa45VtGj6krcgin_45Jvf39c33Spx7R8lUoh4ZlmRHVg5PRQxxTETeCWa8y697slhXAvS_GodmW-8o-9Tsl-thZ_uWZw',
    ],
    aspectHint: 'portrait',
    relatedIds: ['fluid-silk-slip-dress', 'strappy-heel', 'vault-clutch'],
  },

  // Wishlist featured items (My_Wishlist.html)
  {
    id: 'sculpted-silk-gown',
    name: 'Sculpted Silk Gown',
    subtitle: "Autumn / Winter '24",
    season: "Autumn / Winter '24",
    collection: 'Curated Selection',
    price: 2450,
    category: 'dresses',
    fabric: 'SILK',
    fabricLabel: '100% Double-Faced Silk',
    color: 'OBSIDIAN',
    colorLabel: 'Obsidian',
    origin: 'Milan, Italy',
    sizes: ['XS', 'S', 'M', 'L'],
    defaultSize: 'S',
    description:
      'Floor-sweeping column gown constructed from heavy double-faced satin silk. Sculpted shoulder draping cascades into a hushed train engineered for evening stillness.',
    sustainability:
      'Crafted from traceable silk filaments woven at heritage mills in Lombardy with natural dye finishes.',
    care: 'Professional silk dry clean only. Store hung in full-length cotton garment bag.',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAXjm9gytZ_vcWUwuQtTUMW7UVTAGFj0tPbYXZa_Pb5veWnmekt9H4g_dD1BYk-gKY6P4W-55ImCXo7tVwRNaKQpvRHRVUljk5-ka7xFJ2ESLobdWw0V5tjiat3TloS6UFTRnSSKcqHWnxPfOMt2Vsw3RuLE_afbkAKafGbRUYzU-FlcmWLyW2lf8DFRMjJNXRNqlsZbOj5xklFzvlvKzByQVpQQ_rqhafTiVGiXXLMgdSLRih2uS28gVQmd5l1tiXULhOb5B8fd7Y',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBpkKP_ZyaC5JOQMv4yCwUSrEzhHCgMG37K30xI8JFAPwYTZD2xxmiLgWlWWrF-NnTx5U9a7eHZz3iGmYO5oO5HnaPUusIXeMD9YaJIfRfvbvzOPzpkiPaoLCYmdsQMpu_oCd_hATlq-NJRg-8PI6-Zhn2eHWo0tXc-hC8Zp4odTW9BEY8RbcH8Rb_VCM0XGctYPk2TLprbi3sa6AWOOCaVa2kXe92kAjtuMyB02Qmgh54vj-Z3D5a6i-a_Fdx4_VCryQ4qeTwqPfM',
    ],
    aspectHint: 'square',
    relatedIds: ['strappy-heel', 'archive-clutch', 'helix-earrings'],
  },
  {
    id: 'archive-clutch',
    name: 'Archive Clutch',
    subtitle: 'Full-Grain Calfskin',
    season: "Autumn / Winter '24",
    collection: 'Curated Selection',
    price: 890,
    category: 'accessories',
    fabric: 'LEATHER',
    fabricLabel: 'Vegetable-Tanned Calfskin',
    color: 'MONO',
    colorLabel: 'Obsidian Matte',
    origin: 'Florence, Italy',
    sizes: ['OS'],
    defaultSize: 'OS',
    description:
      'Minimalist folded clutch anchored by precision saddle stitching and a softened geometric silhouette. Reimagined from the maison’s 1998 archive.',
    sustainability:
      'Small-batch production using certified low-impact Italian vegetable tanning.',
    care: 'Keep away from moisture and oil. Store in provided protective pouch.',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCfCXnEoxSjm1vprDCZIO6xHGH4yyRMrAWoA0tdrYH1frMCHvrGY4V-ZZhXqiSM9kCn3qSQUvmnHioppH0PYXbG3rbYfkPaHKcsn3ZR8ql8d0e1YRexykhOPPIDOFMizI-KMK1spqGVVokHHgaEDlkdYqWOqoLb96JprRCRYp01BQC4GcvojMubvOv8ciX0N9Vo7njV3GrCND80HH79hmAixUYDGere_37Ohx0hXD0yf5GGXhDnx5AZSPTVgVvJfIiFRoudsiRMvAA',
    ],
    aspectHint: 'square',
    relatedIds: ['sculpted-silk-gown', 'structured-blazer', 'strappy-heel'],
  },
  {
    id: 'structured-blazer',
    name: 'Structured Blazer',
    subtitle: 'Brushed Wool Gabardine',
    season: "Autumn / Winter '24",
    collection: 'Curated Selection',
    price: 1200,
    category: 'tailoring',
    fabric: 'WOOL',
    fabricLabel: '100% Merino Gabardine',
    color: 'OBSIDIAN',
    colorLabel: 'Deep Charcoal',
    origin: 'Paris, France',
    sizes: ['XS', 'S', 'M', 'L'],
    defaultSize: 'M',
    description:
      'Sharp single-breasted tailoring cut with architectural shoulders and an elongated lapel. Half-canvassed construction molds subtly to the wearer over time.',
    sustainability:
      'Responsible wool standard certified cloth with natural corozo nut buttons.',
    care: 'Dry clean sparingly. Steam vertically to refresh fabric drape.',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDa0AOJS1_hnUDp5sTjQBKwvZnErVdmSuRWibtbC2OxMO3YBdF2vh_CiiLc9g_tCKxgdGq3f10v4ukY2SsANfrB5kW-0aMpcnjq9nK-RtqAa7SX3BP5m-wuXR_TYoE1NXh5PDBD029VzWutYrCp9U6_6jKmmgoey9jm9pV_FkDAw5oL8lu3Ab2Msrhy1Cg_bidj5l8QCmmqjnpTydARkfmVWXqsW2mpfBjTQ5FpodtSNI1PCE9YUPZcu-7Bc6WJUCCx5wJcEsP4MhE',
      LOOKBOOK_ASSETS.editorial2,
    ],
    aspectHint: 'portrait',
    relatedIds: ['void-trousers', 'silk-narrative', 'leather-obscura'],
  },
  {
    id: 'lumiere-trench',
    name: 'Lumière Trench',
    subtitle: 'Limited Edition',
    season: "Autumn / Winter '24",
    collection: 'Curated Selection',
    price: 3100,
    category: 'outerwear',
    fabric: 'WOOL',
    fabricLabel: 'Cashmere & Virgin Wool',
    color: 'CHALK',
    colorLabel: 'Bone & Noir',
    origin: 'Milan, Italy',
    sizes: ['XS', 'S', 'M', 'L'],
    defaultSize: 'S',
    description:
      'Our house signature overcoat released in a numbered edition of fifty pieces. Double-faced cashmere-wool ensures whisper-light warmth with dramatic floor-skimming motion.',
    sustainability:
      'Individually numbered inside the placket to honor longevity, repairability, and circular atelier care.',
    care: 'Annual specialist dry cleaning. Complimentary atelier pressing provided at all flagship boutiques.',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCY3wii-Z4qR0xFlKFPvv4vnkF_KTx2WERbN3fhmhdFxcIPOg2Xqx3nhnMLnNOaeuiT1JTmbY3IfHPS17KWSGxk5SPK6oVgMACf8_1yJHFqSqfGig6p218DlZ_NqVliWOvJcvyLTTmrKMcAjchrkZ5zShL-fujANRW9C-4arGKku9eklL5rhtuGkMtYkALlqKAKdF1Ye3Vn7mzV3VNl25R28XBPMPsvJgKpSwlxQKMbjUUttFxJIxX7Ue-cvdjJH-j72QnK0s8QSnA',
      LOOKBOOK_ASSETS.editorial1,
    ],
    aspectHint: 'square',
    editionLabel: 'Limited Edition',
    relatedIds: ['void-trousers', 'fluid-silk-slip-dress', 'vault-clutch'],
  },
  // Editorial featured piece from Home_Lookbook.html
  {
    id: 'monolith-coat',
    name: 'The Monolith Coat',
    subtitle: 'Raw Silk & Wool',
    season: 'Issue No. 04 — Essentialism',
    collection: 'Issue No. 04',
    price: 1850,
    category: 'outerwear',
    fabric: 'SILK',
    fabricLabel: 'Raw Silk & Structured Wool',
    color: 'MONO',
    colorLabel: 'Monochrome Slate',
    origin: 'Milan, Italy',
    sizes: ['XS', 'S', 'M', 'L'],
    defaultSize: 'M',
    description:
      'Structural integrity meets raw silk. A study in architectural volume for the modern nomad, engineered with concealed gussets and hand-finished edges.',
    sustainability:
      'Blended raw tussah silk with traceable wool, woven exclusively for Issue No. 04.',
    care: 'Dry clean only. Air between wears in a cool, dry space.',
    images: [LOOKBOOK_ASSETS.editorial1, LOOKBOOK_ASSETS.editorial2],
    aspectHint: 'portrait',
    grayscale: true,
    relatedIds: ['fluid-silk-slip-dress', 'void-trousers', 'leather-obscura'],
  },
];

export const INITIAL_WISHLIST_IDS = [
  'sculpted-silk-gown',
  'archive-clutch',
  'structured-blazer',
  'lumiere-trench',
];

export const DEFAULT_PRODUCT_ID = 'fluid-silk-slip-dress';

export const formatPrice = (amount: number, showDecimals = false) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: showDecimals ? 2 : 0,
    maximumFractionDigits: showDecimals ? 2 : 0,
  }).format(amount);
