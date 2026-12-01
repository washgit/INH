/**
 * Inner Health Consultation Hub - Core E-Commerce & Interactive Application
 * Concept & Theme: Wellness Warehouse Style
 * - Displays verified front bottle/box label images as primary display
 * - Multi-image gallery for side/back nutrition and ingredient panels
 * - Real ZAR retail prices and instant WhatsApp checkout
 */

(function () {
  'use strict';

  // --- State Management ---
  const state = {
    activeCategory: 'all',
    searchQuery: '',
    sortBy: 'featured',
    selectedGoal: null,
    cart: JSON.parse(localStorage.getItem('innerhealth_cart') || '[]'),
    selectedProduct: null
  };

  // Exact 1-to-1 mapping of primary front bottle/box labels and additional gallery pictures
  const PRODUCT_IMAGE_REGISTRY = {
    'W01': {
      image: 'assets/products/supplements_and_nutrition/IMG_3519.jpg',
      gallery: ['assets/products/supplements_and_nutrition/IMG_3519.jpg', 'assets/products/supplements_and_nutrition/IMG_3520.jpg']
    },
    'W02': {
      image: 'assets/products/supplements_and_nutrition/IMG_3521.jpg',
      gallery: ['assets/products/supplements_and_nutrition/IMG_3521.jpg', 'assets/products/supplements_and_nutrition/IMG_3522.jpg', 'assets/products/supplements_and_nutrition/IMG_3523.jpg']
    },
    'W03': {
      image: 'assets/products/supplements_and_nutrition/IMG_3524.jpg',
      gallery: ['assets/products/supplements_and_nutrition/IMG_3524.jpg', 'assets/products/supplements_and_nutrition/IMG_3525.jpg', 'assets/products/supplements_and_nutrition/IMG_3526.jpg']
    },
    'W04': {
      image: 'assets/products/supplements_and_nutrition/IMG_3546.jpg',
      gallery: ['assets/products/supplements_and_nutrition/IMG_3546.jpg', 'assets/products/supplements_and_nutrition/IMG_3547.jpg', 'assets/products/supplements_and_nutrition/IMG_3548.jpg']
    },
    'W05': {
      image: 'assets/products/supplements_and_nutrition/IMG_3590.jpg',
      gallery: ['assets/products/supplements_and_nutrition/IMG_3590.jpg', 'assets/products/supplements_and_nutrition/IMG_3591.jpg', 'assets/products/supplements_and_nutrition/IMG_3592.jpg']
    },
    'W06': {
      image: 'assets/products/supplements_and_nutrition/IMG_3593.jpg',
      gallery: ['assets/products/supplements_and_nutrition/IMG_3593.jpg', 'assets/products/supplements_and_nutrition/IMG_3594.jpg', 'assets/products/supplements_and_nutrition/IMG_3595.jpg']
    },
    'W07': {
      image: 'assets/products/supplements_and_nutrition/IMG_3596.jpg',
      gallery: ['assets/products/supplements_and_nutrition/IMG_3596.jpg', 'assets/products/supplements_and_nutrition/IMG_3597.jpg', 'assets/products/supplements_and_nutrition/IMG_3598.jpg']
    },
    'W08': {
      image: 'assets/products/supplements_and_nutrition/IMG_3599.jpg',
      gallery: ['assets/products/supplements_and_nutrition/IMG_3599.jpg', 'assets/products/supplements_and_nutrition/IMG_3600.jpg', 'assets/products/supplements_and_nutrition/IMG_3601.jpg']
    },
    'W09': {
      image: 'assets/products/supplements_and_nutrition/IMG_3602.jpg',
      gallery: ['assets/products/supplements_and_nutrition/IMG_3602.jpg', 'assets/products/supplements_and_nutrition/IMG_3603.jpg', 'assets/products/supplements_and_nutrition/IMG_3604.jpg']
    },
    'W10': {
      image: 'assets/products/teas_and_functional_drinks/IMG_3527.jpg',
      gallery: ['assets/products/teas_and_functional_drinks/IMG_3527.jpg', 'assets/products/teas_and_functional_drinks/IMG_3528.jpg', 'assets/products/teas_and_functional_drinks/IMG_3529.jpg']
    },
    'W11': {
      image: 'assets/products/teas_and_functional_drinks/IMG_3530.jpg',
      gallery: ['assets/products/teas_and_functional_drinks/IMG_3530.jpg', 'assets/products/teas_and_functional_drinks/IMG_3531.jpg', 'assets/products/teas_and_functional_drinks/IMG_3532.jpg', 'assets/products/teas_and_functional_drinks/IMG_3533.jpg']
    },
    'W12': {
      image: 'assets/products/teas_and_functional_drinks/IMG_3538.jpg',
      gallery: ['assets/products/teas_and_functional_drinks/IMG_3538.jpg', 'assets/products/teas_and_functional_drinks/IMG_3539.jpg', 'assets/products/teas_and_functional_drinks/IMG_3540.jpg', 'assets/products/teas_and_functional_drinks/IMG_3541.jpg']
    },
    'W13': {
      image: 'assets/products/teas_and_functional_drinks/IMG_3566.jpg',
      gallery: ['assets/products/teas_and_functional_drinks/IMG_3566.jpg', 'assets/products/teas_and_functional_drinks/IMG_3567.jpg']
    },
    'W14': {
      image: 'assets/products/teas_and_functional_drinks/IMG_3573.jpg',
      gallery: ['assets/products/teas_and_functional_drinks/IMG_3573.jpg', 'assets/products/teas_and_functional_drinks/IMG_3574.jpg', 'assets/products/teas_and_functional_drinks/IMG_3575.jpg', 'assets/products/teas_and_functional_drinks/IMG_3576.jpg']
    },
    'W15': {
      image: 'assets/products/teas_and_functional_drinks/IMG_3577.jpg',
      gallery: ['assets/products/teas_and_functional_drinks/IMG_3577.jpg', 'assets/products/teas_and_functional_drinks/IMG_3578.jpg', 'assets/products/teas_and_functional_drinks/IMG_3579.jpg']
    },
    'W16': {
      image: 'assets/products/teas_and_functional_drinks/IMG_3568.jpg',
      gallery: ['assets/products/teas_and_functional_drinks/IMG_3568.jpg', 'assets/products/teas_and_functional_drinks/IMG_3569.jpg']
    },
    'W17': {
      image: 'assets/products/teas_and_functional_drinks/IMG_3580.jpg',
      gallery: ['assets/products/teas_and_functional_drinks/IMG_3580.jpg', 'assets/products/teas_and_functional_drinks/IMG_3581.jpg']
    },
    'W18': {
      image: 'assets/products/teas_and_functional_drinks/IMG_3582.jpg',
      gallery: ['assets/products/teas_and_functional_drinks/IMG_3582.jpg', 'assets/products/teas_and_functional_drinks/IMG_3583.jpg']
    },
    'W19': {
      image: 'assets/products/teas_and_functional_drinks/IMG_3584.jpg',
      gallery: ['assets/products/teas_and_functional_drinks/IMG_3584.jpg', 'assets/products/teas_and_functional_drinks/IMG_3585.jpg']
    },
    'W20': {
      image: 'assets/products/teas_and_functional_drinks/IMG_3586.jpg',
      gallery: ['assets/products/teas_and_functional_drinks/IMG_3586.jpg']
    },
    'W21': {
      image: 'assets/products/teas_and_functional_drinks/IMG_3566.jpg',
      gallery: ['assets/products/teas_and_functional_drinks/IMG_3566.jpg', 'assets/products/teas_and_functional_drinks/IMG_3567.jpg']
    },
    'W22': {
      image: 'assets/products/teas_and_functional_drinks/IMG_3567.jpg',
      gallery: ['assets/products/teas_and_functional_drinks/IMG_3567.jpg']
    },
    'W23': {
      image: 'assets/products/supplements_and_nutrition/IMG_3605.jpg',
      gallery: ['assets/products/supplements_and_nutrition/IMG_3605.jpg', 'assets/products/supplements_and_nutrition/IMG_3606.jpg']
    },
    'W24': {
      image: 'assets/products/supplements_and_nutrition/IMG_3607.jpg',
      gallery: ['assets/products/supplements_and_nutrition/IMG_3607.jpg', 'assets/products/supplements_and_nutrition/IMG_3608.jpg']
    },
    'W25': {
      image: 'assets/products/supplements_and_nutrition/IMG_3609.jpg',
      gallery: ['assets/products/supplements_and_nutrition/IMG_3609.jpg', 'assets/products/supplements_and_nutrition/IMG_3610.jpg']
    },
    'W26': {
      image: 'assets/products/supplements_and_nutrition/IMG_3611.jpg',
      gallery: ['assets/products/supplements_and_nutrition/IMG_3611.jpg', 'assets/products/supplements_and_nutrition/IMG_3612.jpg', 'assets/products/supplements_and_nutrition/IMG_3613.jpg']
    },
    'W27': {
      image: 'assets/products/supplements_and_nutrition/IMG_3614.jpg',
      gallery: ['assets/products/supplements_and_nutrition/IMG_3614.jpg', 'assets/products/supplements_and_nutrition/IMG_3615.jpg']
    },
    'W28': {
      image: 'assets/products/supplements_and_nutrition/IMG_3616.jpg',
      gallery: ['assets/products/supplements_and_nutrition/IMG_3616.jpg', 'assets/products/supplements_and_nutrition/IMG_3617.jpg', 'assets/products/supplements_and_nutrition/IMG_3618.jpg']
    },
    'W29': {
      image: 'assets/products/supplements_and_nutrition/IMG_3619.jpg',
      gallery: ['assets/products/supplements_and_nutrition/IMG_3619.jpg', 'assets/products/supplements_and_nutrition/IMG_3620.jpg', 'assets/products/supplements_and_nutrition/IMG_3621.jpg']
    },
    'W30': {
      image: 'assets/products/supplements_and_nutrition/IMG_3622.jpg',
      gallery: ['assets/products/supplements_and_nutrition/IMG_3622.jpg', 'assets/products/supplements_and_nutrition/IMG_3623.jpg', 'assets/products/supplements_and_nutrition/IMG_3624.jpg']
    },
    'W31': {
      image: 'assets/products/supplements_and_nutrition/IMG_3625.jpg',
      gallery: ['assets/products/supplements_and_nutrition/IMG_3625.jpg', 'assets/products/supplements_and_nutrition/IMG_3626.jpg', 'assets/products/supplements_and_nutrition/IMG_3627.jpg']
    },
    'W32': {
      image: 'assets/products/supplements_and_nutrition/IMG_3631.jpg',
      gallery: ['assets/products/supplements_and_nutrition/IMG_3631.jpg', 'assets/products/supplements_and_nutrition/IMG_3632.jpg', 'assets/products/supplements_and_nutrition/IMG_3633.jpg']
    },
    'W33': {
      image: 'assets/products/supplements_and_nutrition/IMG_3634.jpg',
      gallery: ['assets/products/supplements_and_nutrition/IMG_3634.jpg', 'assets/products/supplements_and_nutrition/IMG_3635.jpg', 'assets/products/supplements_and_nutrition/IMG_3636.jpg']
    },
    'W34': {
      image: 'assets/products/supplements_and_nutrition/IMG_3637.jpg',
      gallery: ['assets/products/supplements_and_nutrition/IMG_3637.jpg', 'assets/products/supplements_and_nutrition/IMG_3638.jpg', 'assets/products/supplements_and_nutrition/IMG_3639.jpg']
    },
    'W35': {
      image: 'assets/products/supplements_and_nutrition/IMG_3640.jpg',
      gallery: ['assets/products/supplements_and_nutrition/IMG_3640.jpg', 'assets/products/supplements_and_nutrition/IMG_3641.jpg', 'assets/products/supplements_and_nutrition/IMG_3642.jpg', 'assets/products/supplements_and_nutrition/IMG_3643.jpg']
    },
    'W36': {
      image: 'assets/products/supplements_and_nutrition/IMG_3644.jpg',
      gallery: ['assets/products/supplements_and_nutrition/IMG_3644.jpg', 'assets/products/supplements_and_nutrition/IMG_3645.jpg', 'assets/products/supplements_and_nutrition/IMG_3646.jpg']
    },
    'W37': {
      image: 'assets/products/supplements_and_nutrition/IMG_3647.jpg',
      gallery: ['assets/products/supplements_and_nutrition/IMG_3647.jpg', 'assets/products/supplements_and_nutrition/IMG_3648.jpg', 'assets/products/supplements_and_nutrition/IMG_3649.jpg']
    },
    'W38': {
      image: 'assets/products/supplements_and_nutrition/IMG_3650.jpg',
      gallery: ['assets/products/supplements_and_nutrition/IMG_3650.jpg', 'assets/products/supplements_and_nutrition/IMG_3651.jpg', 'assets/products/supplements_and_nutrition/IMG_3652.jpg']
    },
    'W39': {
      image: 'assets/products/supplements_and_nutrition/IMG_3653.jpg',
      gallery: ['assets/products/supplements_and_nutrition/IMG_3653.jpg', 'assets/products/supplements_and_nutrition/IMG_3654.jpg', 'assets/products/supplements_and_nutrition/IMG_3655.jpg', 'assets/products/supplements_and_nutrition/IMG_3656.jpg']
    },
    'W40': {
      image: 'assets/products/supplements_and_nutrition/IMG_3657.jpg',
      gallery: ['assets/products/supplements_and_nutrition/IMG_3657.jpg', 'assets/products/supplements_and_nutrition/IMG_3658.jpg', 'assets/products/supplements_and_nutrition/IMG_3659.jpg']
    },
    'W41': {
      image: 'assets/products/supplements_and_nutrition/IMG_3660.jpg',
      gallery: ['assets/products/supplements_and_nutrition/IMG_3660.jpg', 'assets/products/supplements_and_nutrition/IMG_3661.jpg', 'assets/products/supplements_and_nutrition/IMG_3662.jpg']
    },
    'W42': {
      image: 'assets/products/supplements_and_nutrition/IMG_3663.jpg',
      gallery: ['assets/products/supplements_and_nutrition/IMG_3663.jpg', 'assets/products/supplements_and_nutrition/IMG_3664.jpg', 'assets/products/supplements_and_nutrition/IMG_3665.jpg']
    },
    'W43': {
      image: 'assets/products/supplements_and_nutrition/IMG_3666.jpg',
      gallery: ['assets/products/supplements_and_nutrition/IMG_3666.jpg', 'assets/products/supplements_and_nutrition/IMG_3667.jpg', 'assets/products/supplements_and_nutrition/IMG_3668.jpg']
    },
    'W44': {
      image: 'assets/products/skin_body_and_feminine_care/IMG_3534.jpg',
      gallery: ['assets/products/skin_body_and_feminine_care/IMG_3534.jpg', 'assets/products/skin_body_and_feminine_care/IMG_3535.jpg', 'assets/products/skin_body_and_feminine_care/IMG_3536.jpg', 'assets/products/skin_body_and_feminine_care/IMG_3537.jpg']
    },
    'W45': {
      image: 'assets/products/teas_and_functional_drinks/IMG_3570.jpg',
      gallery: ['assets/products/teas_and_functional_drinks/IMG_3570.jpg', 'assets/products/teas_and_functional_drinks/IMG_3571.jpg', 'assets/products/teas_and_functional_drinks/IMG_3572.jpg']
    },
    'W46': {
      image: 'assets/products/supplements_and_nutrition/IMG_3669.jpg',
      gallery: ['assets/products/supplements_and_nutrition/IMG_3669.jpg', 'assets/products/supplements_and_nutrition/IMG_3670.jpg', 'assets/products/supplements_and_nutrition/IMG_3671.jpg']
    },
    'W47': {
      image: 'assets/products/supplements_and_nutrition/IMG_3675.jpg',
      gallery: ['assets/products/supplements_and_nutrition/IMG_3675.jpg', 'assets/products/supplements_and_nutrition/IMG_3676.jpg', 'assets/products/supplements_and_nutrition/IMG_3677.jpg', 'assets/products/supplements_and_nutrition/IMG_3678.jpg', 'assets/products/supplements_and_nutrition/IMG_3679.jpg', 'assets/products/supplements_and_nutrition/IMG_3680.jpg']
    },
    'W48': {
      image: 'assets/products/supplements_and_nutrition/IMG_3681.jpg',
      gallery: ['assets/products/supplements_and_nutrition/IMG_3681.jpg', 'assets/products/supplements_and_nutrition/IMG_3682.jpg']
    },
    'W49': {
      image: 'assets/products/supplements_and_nutrition/IMG_3683.jpg',
      gallery: ['assets/products/supplements_and_nutrition/IMG_3683.jpg', 'assets/products/supplements_and_nutrition/IMG_3684.jpg']
    },
    'W50': {
      image: 'assets/products/supplements_and_nutrition/IMG_3685.jpg',
      gallery: ['assets/products/supplements_and_nutrition/IMG_3685.jpg', 'assets/products/supplements_and_nutrition/IMG_3686.jpg', 'assets/products/supplements_and_nutrition/IMG_3687.jpg']
    },
    'W51': {
      image: 'assets/products/supplements_and_nutrition/IMG_3688.jpg',
      gallery: ['assets/products/supplements_and_nutrition/IMG_3688.jpg', 'assets/products/supplements_and_nutrition/IMG_3689.jpg', 'assets/products/supplements_and_nutrition/IMG_3690.jpg', 'assets/products/supplements_and_nutrition/IMG_3691.jpg']
    },
    'W52': {
      image: 'assets/products/topical_plasters_and_pads/IMG_3558.jpg',
      gallery: ['assets/products/topical_plasters_and_pads/IMG_3558.jpg', 'assets/products/topical_plasters_and_pads/IMG_3559.jpg', 'assets/products/topical_plasters_and_pads/IMG_3560.jpg', 'assets/products/topical_plasters_and_pads/IMG_3564.jpg', 'assets/products/topical_plasters_and_pads/IMG_3565.jpg']
    },
    'W53': {
      image: 'assets/products/teas_and_functional_drinks/IMG_3672.jpg',
      gallery: ['assets/products/teas_and_functional_drinks/IMG_3672.jpg', 'assets/products/teas_and_functional_drinks/IMG_3673.jpg', 'assets/products/teas_and_functional_drinks/IMG_3674.jpg']
    },
        'W54': {
      image: 'assets/products/oral_care_and_hygiene/IMG_3549.jpg',
      gallery: ['assets/products/oral_care_and_hygiene/IMG_3549.jpg', 'assets/products/oral_care_and_hygiene/IMG_3550.jpg', 'assets/products/oral_care_and_hygiene/IMG_3551.jpg']
    },
    'W54B': {
      image: 'assets/products/oral_care_and_hygiene/IMG_3555.jpg',
      gallery: ['assets/products/oral_care_and_hygiene/IMG_3555.jpg', 'assets/products/oral_care_and_hygiene/IMG_3556.jpg', 'assets/products/oral_care_and_hygiene/IMG_3557.jpg']
    },
    'W72': {
      image: 'assets/products/skin_body_and_feminine_care/IMG_3750.jpg',
      gallery: ['assets/products/skin_body_and_feminine_care/IMG_3750.jpg', 'assets/products/skin_body_and_feminine_care/IMG_3751.jpg', 'assets/products/skin_body_and_feminine_care/IMG_3752.jpg']
    },
    'W72B': {
      image: 'assets/products/skin_body_and_feminine_care/IMG_3747.jpg',
      gallery: ['assets/products/skin_body_and_feminine_care/IMG_3747.jpg', 'assets/products/skin_body_and_feminine_care/IMG_3748.jpg', 'assets/products/skin_body_and_feminine_care/IMG_3749.jpg']
    },
    'W72C': {
      image: 'assets/products/skin_body_and_feminine_care/IMG_3750.jpg',
      gallery: ['assets/products/skin_body_and_feminine_care/IMG_3750.jpg']
    },
    'W71B': {
      image: 'assets/products/skin_body_and_feminine_care/IMG_3744.jpg',
      gallery: ['assets/products/skin_body_and_feminine_care/IMG_3744.jpg', 'assets/products/skin_body_and_feminine_care/IMG_3745.jpg', 'assets/products/skin_body_and_feminine_care/IMG_3746.jpg']
    },
    'W54_OLD': {
      image: 'assets/products/oral_care_and_hygiene/IMG_3549.jpg',
      gallery: ['assets/products/oral_care_and_hygiene/IMG_3549.jpg', 'assets/products/oral_care_and_hygiene/IMG_3550.jpg', 'assets/products/oral_care_and_hygiene/IMG_3551.jpg']
    },
    'W55': {
      image: 'assets/products/supplements_and_nutrition/IMG_3692.jpg',
      gallery: ['assets/products/supplements_and_nutrition/IMG_3692.jpg', 'assets/products/supplements_and_nutrition/IMG_3693.jpg', 'assets/products/supplements_and_nutrition/IMG_3694.jpg']
    },
    'W56': {
      image: 'assets/products/supplements_and_nutrition/IMG_3695.jpg',
      gallery: ['assets/products/supplements_and_nutrition/IMG_3695.jpg', 'assets/products/supplements_and_nutrition/IMG_3696.jpg', 'assets/products/supplements_and_nutrition/IMG_3697.jpg', 'assets/products/supplements_and_nutrition/IMG_3698.jpg']
    },
    'W57': {
      image: 'assets/products/supplements_and_nutrition/IMG_3699.jpg',
      gallery: ['assets/products/supplements_and_nutrition/IMG_3699.jpg', 'assets/products/supplements_and_nutrition/IMG_3700.jpg', 'assets/products/supplements_and_nutrition/IMG_3701.jpg']
    },
    'W58': {
      image: 'assets/products/supplements_and_nutrition/IMG_3702.jpg',
      gallery: ['assets/products/supplements_and_nutrition/IMG_3702.jpg', 'assets/products/supplements_and_nutrition/IMG_3703.jpg', 'assets/products/supplements_and_nutrition/IMG_3704.jpg']
    },
    'W59': {
      image: 'assets/products/supplements_and_nutrition/IMG_3705.jpg',
      gallery: ['assets/products/supplements_and_nutrition/IMG_3705.jpg', 'assets/products/supplements_and_nutrition/IMG_3706.jpg', 'assets/products/supplements_and_nutrition/IMG_3707.jpg']
    },
    'W60': {
      image: 'assets/products/supplements_and_nutrition/IMG_3708.jpg',
      gallery: ['assets/products/supplements_and_nutrition/IMG_3708.jpg', 'assets/products/supplements_and_nutrition/IMG_3709.jpg', 'assets/products/supplements_and_nutrition/IMG_3710.jpg']
    },
    'W61': {
      image: 'assets/products/supplements_and_nutrition/IMG_3711.jpg',
      gallery: ['assets/products/supplements_and_nutrition/IMG_3711.jpg', 'assets/products/supplements_and_nutrition/IMG_3712.jpg', 'assets/products/supplements_and_nutrition/IMG_3713.jpg']
    },
    'W62': {
      image: 'assets/products/supplements_and_nutrition/IMG_3714.jpg',
      gallery: ['assets/products/supplements_and_nutrition/IMG_3714.jpg', 'assets/products/supplements_and_nutrition/IMG_3715.jpg', 'assets/products/supplements_and_nutrition/IMG_3716.jpg']
    },
    'W63': {
      image: 'assets/products/supplements_and_nutrition/IMG_3717.jpg',
      gallery: ['assets/products/supplements_and_nutrition/IMG_3717.jpg', 'assets/products/supplements_and_nutrition/IMG_3718.jpg', 'assets/products/supplements_and_nutrition/IMG_3719.jpg']
    },
    'W64': {
      image: 'assets/products/supplements_and_nutrition/IMG_3720.jpg',
      gallery: ['assets/products/supplements_and_nutrition/IMG_3720.jpg', 'assets/products/supplements_and_nutrition/IMG_3721.jpg']
    },
    'W65': {
      image: 'assets/products/skin_body_and_feminine_care/IMG_3542.jpg',
      gallery: ['assets/products/skin_body_and_feminine_care/IMG_3542.jpg', 'assets/products/skin_body_and_feminine_care/IMG_3543.jpg', 'assets/products/skin_body_and_feminine_care/IMG_3544.jpg', 'assets/products/skin_body_and_feminine_care/IMG_3545.jpg']
    },
    'W66': {
      image: 'assets/products/supplements_and_nutrition/IMG_3722.jpg',
      gallery: ['assets/products/supplements_and_nutrition/IMG_3722.jpg', 'assets/products/supplements_and_nutrition/IMG_3723.jpg', 'assets/products/supplements_and_nutrition/IMG_3724.jpg']
    },
    'W67': {
      image: 'assets/products/supplements_and_nutrition/IMG_3725.jpg',
      gallery: ['assets/products/supplements_and_nutrition/IMG_3725.jpg', 'assets/products/supplements_and_nutrition/IMG_3726.jpg', 'assets/products/supplements_and_nutrition/IMG_3727.jpg']
    },
    'W68': {
      image: 'assets/products/supplements_and_nutrition/IMG_3728.jpg',
      gallery: ['assets/products/supplements_and_nutrition/IMG_3728.jpg', 'assets/products/supplements_and_nutrition/IMG_3729.jpg', 'assets/products/supplements_and_nutrition/IMG_3730.jpg']
    },
    'W69': {
      image: 'assets/products/supplements_and_nutrition/IMG_3731.jpg',
      gallery: ['assets/products/supplements_and_nutrition/IMG_3731.jpg', 'assets/products/supplements_and_nutrition/IMG_3732.jpg', 'assets/products/supplements_and_nutrition/IMG_3733.jpg']
    },
    'W70': {
      image: 'assets/products/skin_body_and_feminine_care/IMG_3744.jpg',
      gallery: ['assets/products/skin_body_and_feminine_care/IMG_3744.jpg', 'assets/products/skin_body_and_feminine_care/IMG_3745.jpg', 'assets/products/skin_body_and_feminine_care/IMG_3746.jpg']
    },
    'W71': {
      image: 'assets/products/skin_body_and_feminine_care/IMG_3747.jpg',
      gallery: ['assets/products/skin_body_and_feminine_care/IMG_3747.jpg', 'assets/products/skin_body_and_feminine_care/IMG_3748.jpg', 'assets/products/skin_body_and_feminine_care/IMG_3749.jpg']
    },
    'W72': {
      image: 'assets/products/skin_body_and_feminine_care/IMG_3750.jpg',
      gallery: ['assets/products/skin_body_and_feminine_care/IMG_3750.jpg', 'assets/products/skin_body_and_feminine_care/IMG_3751.jpg', 'assets/products/skin_body_and_feminine_care/IMG_3752.jpg']
    }
  };

  // Assign verified front bottle/box label images and packaging galleries to all 72 products
  function initializeProductImages() {
    PRODUCTS_DATA.forEach(product => {
      const mapped = PRODUCT_IMAGE_REGISTRY[product.code];
      if (mapped) {
        product.image = mapped.image;
        product.gallery = mapped.gallery;
      } else {
        product.image = 'assets/logo.jpg';
        product.gallery = ['assets/logo.jpg'];
      }
    });
  }

  // --- Cart Helpers ---
  function saveCart() {
    localStorage.setItem('innerhealth_cart', JSON.stringify(state.cart));
    updateCartUI();
  }

  function addToCart(productCode, quantity = 1) {
    const product = PRODUCTS_DATA.find(p => p.code === productCode);
    if (!product) return;

    const existingIndex = state.cart.findIndex(item => item.code === productCode);
    if (existingIndex > -1) {
      state.cart[existingIndex].qty += quantity;
    } else {
      state.cart.push({
        code: product.code,
        name: product.name,
        price: product.price,
        image: product.image,
        qty: quantity
      });
    }

    saveCart();
    showToast(`✓ Added ${product.name} to your bag`);
  }

  function removeFromCart(productCode) {
    state.cart = state.cart.filter(item => item.code !== productCode);
    saveCart();
  }

  function updateItemQty(productCode, delta) {
    const item = state.cart.find(i => i.code === productCode);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      removeFromCart(productCode);
    } else {
      saveCart();
    }
  }

  function updateCartUI() {
    const totalCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = state.cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const deliveryFee = subtotal >= SHOP_INFO.freeDeliveryThreshold || subtotal === 0 ? 0 : SHOP_INFO.deliveryFee;
    const total = subtotal + deliveryFee;

    // Header counter
    const headerCount = document.getElementById('headerCartCount');
    if (headerCount) headerCount.textContent = totalCount;

    // Drawer elements
    const drawerBody = document.getElementById('cartDrawerBody');
    const subtotalEl = document.getElementById('cartSubtotal');
    const deliveryEl = document.getElementById('cartDelivery');
    const totalEl = document.getElementById('cartTotal');

    if (subtotalEl) subtotalEl.textContent = `R ${subtotal.toLocaleString()}`;
    if (deliveryEl) {
      deliveryEl.textContent = deliveryFee === 0 ? (subtotal === 0 ? 'R 0' : 'FREE') : `R ${deliveryFee}`;
    }
    if (totalEl) totalEl.textContent = `R ${total.toLocaleString()}`;

    if (drawerBody) {
      if (state.cart.length === 0) {
        drawerBody.innerHTML = `
          <div class="cart-empty-message">
            <div style="font-size: 3rem; margin-bottom: 0.75rem;">🛍️</div>
            <h4 style="color: var(--ww-petrol); margin-bottom: 0.5rem;">Your consultation bag is empty</h4>
            <p style="font-size: 0.88rem;">Explore our 72 natural botanical remedies and add items to your consultation order.</p>
          </div>
        `;
      } else {
        let html = '';
        state.cart.forEach(item => {
          html += `
            <div class="cart-item-row">
              <img src="${item.image}" alt="${item.name}" class="cart-item-img" onerror="this.src='assets/logo.jpg'">
              <div class="cart-item-details">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">R ${item.price.toLocaleString()}</div>
                <div class="cart-qty-ctrls">
                  <button class="cart-qty-btn btn-qty-minus" data-code="${item.code}">-</button>
                  <span class="cart-qty-val">${item.qty}</span>
                  <button class="cart-qty-btn btn-qty-plus" data-code="${item.code}">+</button>
                  <button class="cart-qty-btn btn-item-del" data-code="${item.code}" style="margin-left: auto; color: var(--ww-coral); border: none; font-size: 1.1rem;" title="Remove">✕</button>
                </div>
              </div>
            </div>
          `;
        });
        drawerBody.innerHTML = html;

        drawerBody.querySelectorAll('.btn-qty-minus').forEach(b => {
          b.addEventListener('click', () => updateItemQty(b.getAttribute('data-code'), -1));
        });
        drawerBody.querySelectorAll('.btn-qty-plus').forEach(b => {
          b.addEventListener('click', () => updateItemQty(b.getAttribute('data-code'), 1));
        });
        drawerBody.querySelectorAll('.btn-item-del').forEach(b => {
          b.addEventListener('click', () => removeFromCart(b.getAttribute('data-code')));
        });
      }
    }
  }

  function checkoutViaWhatsApp() {
    if (state.cart.length === 0) {
      showToast('Your consultation bag is empty!');
      return;
    }

    const subtotal = state.cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const deliveryFee = subtotal >= SHOP_INFO.freeDeliveryThreshold ? 0 : SHOP_INFO.deliveryFee;
    const grandTotal = subtotal + deliveryFee;

    let msg = `*NEW CONSULTATION ORDER — INNER HEALTH HUB*\n`;
    msg += `----------------------------------------\n`;
    state.cart.forEach((item, idx) => {
      msg += `${idx + 1}. *${item.name}* [${item.code}]\n`;
      msg += `   Quantity: ${item.qty} × R${item.price} = R${(item.qty * item.price).toLocaleString()}\n`;
    });
    msg += `----------------------------------------\n`;
    msg += `*Subtotal:* R${subtotal.toLocaleString()}\n`;
    msg += `*Courier Delivery:* ${deliveryFee === 0 ? 'FREE' : 'R' + deliveryFee}\n`;
    msg += `*Total Amount:* R${grandTotal.toLocaleString()} ZAR\n\n`;
    msg += `*Delivery / Collection Request:*\n`;
    msg += `Name: \n`;
    msg += `Delivery Address / City: \n`;
    msg += `Contact Phone: \n`;
    msg += `Payment Preference (EFT / Card / Cash on Collection):\n\n`;
    msg += `_Order submitted from Inner Health Consultation Website_`;

    const waUrl = `https://wa.me/${SHOP_INFO.whatsappNumber}?text=${encodeURIComponent(msg)}`;
    window.open(waUrl, '_blank');
  }

  // --- Catalog Rendering ---
  function renderCatalog() {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;

    let filtered = PRODUCTS_DATA.filter(product => {
      if (state.activeCategory !== 'all' && product.category !== state.activeCategory) {
        return false;
      }

      if (state.searchQuery) {
        const q = state.searchQuery.toLowerCase();
        const matchesCode = product.code.toLowerCase().includes(q);
        const matchesName = product.name.toLowerCase().includes(q);
        const matchesDesc = product.description.toLowerCase().includes(q);
        const matchesTags = product.tags.some(t => t.toLowerCase().includes(q));
        const matchesBenefits = product.benefits.some(b => b.toLowerCase().includes(q));

        if (!matchesCode && !matchesName && !matchesDesc && !matchesTags && !matchesBenefits) {
          return false;
        }
      }

      return true;
    });

    if (state.sortBy === 'price-low') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (state.sortBy === 'price-high') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (state.sortBy === 'name-asc') {
      filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 4rem 1rem; color: var(--ww-text-sub);">
          <div style="font-size: 3rem; margin-bottom: 1rem;">🔍</div>
          <h3 style="font-size: 1.4rem; color: var(--ww-petrol); margin-bottom: 0.5rem;">No remedies match your search</h3>
          <p>Try searching for a different symptom, product code, or ingredient.</p>
          <button class="btn-secondary" style="margin-top: 1.25rem;" id="btnResetFilters">View All 72 Remedies</button>
        </div>
      `;
      const btnReset = document.getElementById('btnResetFilters');
      if (btnReset) {
        btnReset.addEventListener('click', () => {
          state.activeCategory = 'all';
          state.searchQuery = '';
          const searchInput = document.getElementById('catalogSearchInput');
          if (searchInput) searchInput.value = '';
          const headerSearch = document.getElementById('headerSearchInput');
          if (headerSearch) headerSearch.value = '';
          updateFilterPills();
          renderCatalog();
        });
      }
      return;
    }

    let html = '';
    filtered.forEach(p => {
      html += `
        <div class="product-card" data-code="${p.code}">
          <div class="product-card-top">
            <span class="product-badge ${p.badge === 'Bestseller' ? 'bestseller' : ''}">${p.badge || 'Certified Herbal'}</span>
            <span class="product-code">${p.code}</span>
          </div>

          <div class="product-card-image-wrap" data-code="${p.code}" title="Click to view packaging & details">
            <img src="${p.image}" alt="${p.name} - Front Bottle Packaging" class="product-card-image" loading="lazy" onerror="this.src='assets/logo.jpg'">
          </div>

          <div class="product-card-body">
            <span class="product-card-category">${p.categoryName}</span>
            <h4 class="product-card-title" title="${p.name}" data-code="${p.code}">${p.name}</h4>
            <div class="product-card-spec">${p.spec}</div>
            <p class="product-card-desc">${p.description}</p>
            
            <div class="product-card-footer">
              <div class="product-card-price">R ${p.price.toLocaleString()}</div>
              <div class="product-card-actions">
                <button class="btn-card-add" data-code="${p.code}">+ Add</button>
                <a href="https://wa.me/${SHOP_INFO.whatsappNumber}?text=${encodeURIComponent(`Hi, I would like to order ${p.name} (${p.code}) for R${p.price}.\nProduct Photo: ${new URL(p.image, window.location.href).href}`)}" target="_blank" class="btn-card-wa" title="Order via WhatsApp">
                  💬
                </a>
              </div>
            </div>
          </div>
        </div>
      `;
    });

    grid.innerHTML = html;

    // Event listeners
    grid.querySelectorAll('.btn-card-add').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        addToCart(btn.getAttribute('data-code'));
      });
    });

    grid.querySelectorAll('.product-card-image-wrap, .product-card-title').forEach(el => {
      el.addEventListener('click', () => {
        const code = el.getAttribute('data-code') || el.closest('.product-card').getAttribute('data-code');
        openProductModal(code);
      });
    });
  }

  function updateFilterPills() {
    document.querySelectorAll('.filter-pill').forEach(pill => {
      if (pill.getAttribute('data-category') === state.activeCategory) {
        pill.classList.add('active');
      } else {
        pill.classList.remove('active');
      }
    });

    document.querySelectorAll('.category-subnav-link').forEach(link => {
      if (link.getAttribute('data-cat') === state.activeCategory) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }

  // --- Product Detail Modal (Front Label + Multi-Image Gallery) ---
  function openProductModal(productCode) {
    const product = PRODUCTS_DATA.find(p => p.code === productCode);
    if (!product) return;

    state.selectedProduct = product;
    const modalOverlay = document.getElementById('productModalOverlay');
    const modalContainer = document.getElementById('productModalContainer');

    if (!modalContainer || !modalOverlay) return;

    const gallery = product.gallery || [product.image];

    modalContainer.innerHTML = `
      <button class="btn-close-modal" id="btnCloseProductModal" aria-label="Close Modal">✕</button>
      <div class="modal-grid">
        
        <div class="modal-img-col">
          <div class="modal-main-img-wrap">
            <img id="modalMainImg" src="${product.image}" alt="${product.name} - Official Bottle Packaging" onerror="this.src='assets/logo.jpg'">
          </div>

          ${gallery.length > 1 ? `
            <div style="font-size: 0.76rem; font-weight: 700; color: var(--ww-text-muted); margin-bottom: 0.35rem; text-transform: uppercase; letter-spacing: 0.05em;">
              Packaging Views (Front, Facts & Directions):
            </div>
            <div class="modal-gallery-thumbs" id="modalGalleryThumbs">
              ${gallery.map((img, idx) => `
                <img src="${img}" class="modal-thumb ${idx === 0 ? 'active' : ''}" alt="${product.name} View ${idx + 1}" data-src="${img}" onerror="this.style.display='none'">
              `).join('')}
            </div>
          ` : `
            <div style="text-align: center; font-size: 0.78rem; font-weight: 700; color: var(--ww-green);">
              ✓ Official Front Bottle / Box Label
            </div>
          `}
        </div>

        <div class="modal-content-col">
          <div style="display: flex; gap: 0.5rem; align-items: center; margin-bottom: 0.5rem;">
            <span class="product-badge">${product.code}</span>
            <span style="font-size: 0.78rem; font-weight: 700; color: var(--ww-green); text-transform: uppercase;">${product.categoryName}</span>
          </div>

          <h3 style="font-size: 1.5rem; color: var(--ww-petrol); margin-bottom: 0.35rem;">${product.name}</h3>
          <div style="font-weight: 700; color: var(--ww-text-sub); font-size: 0.9rem; margin-bottom: 0.85rem;">Specification: ${product.spec}</div>
          
          <div style="font-size: 1.65rem; font-weight: 800; color: var(--ww-petrol); margin-bottom: 1rem;">
            R ${product.price.toLocaleString()}
            <span style="font-size: 0.8rem; font-weight: normal; color: var(--ww-text-muted); margin-left: 0.4rem;">ZAR (VAT Incl.)</span>
          </div>

          <p style="font-size: 0.92rem; color: var(--ww-text-sub); line-height: 1.65; margin-bottom: 1.25rem;">
            ${product.description}
          </p>

          <h5 style="font-size: 0.84rem; text-transform: uppercase; letter-spacing: 0.06em; color: var(--ww-petrol); margin-bottom: 0.5rem; font-weight: 800;">Key Health Benefits:</h5>
          <ul style="list-style: disc; padding-left: 1.25rem; font-size: 0.88rem; color: var(--ww-text-sub); line-height: 1.65; margin-bottom: 1.25rem;">
            ${product.benefits.map(b => `<li>${b}</li>`).join('')}
          </ul>

          <div style="background: var(--ww-bg-canvas); padding: 0.85rem 1.1rem; border-radius: var(--radius-md); border: 1px solid var(--ww-border); margin-bottom: 1.5rem; font-size: 0.88rem;">
            <strong>📋 Suggested Dosage:</strong> ${product.dosage}
          </div>

          <div style="display: flex; gap: 0.75rem; flex-wrap: wrap;">
            <button class="btn-primary" id="btnModalAddToCart" style="flex: 1;">
              <span>+ Add to Consultation Bag</span>
            </button>
            <a href="https://wa.me/${SHOP_INFO.whatsappNumber}?text=${encodeURIComponent(`Hi, I would like to order ${product.name} (${product.code}) for R${product.price}.\nProduct Photo: ${new URL(product.image, window.location.href).href}`)}" target="_blank" class="btn-secondary" style="background: #25D366; color: #FFFFFF; border-color: #25D366;">
              💬 WhatsApp Order
            </a>
          </div>
        </div>

      </div>
    `;

    modalOverlay.classList.add('open');

    // Gallery thumbnail switcher
    modalContainer.querySelectorAll('.modal-thumb').forEach(thumb => {
      thumb.addEventListener('click', () => {
        const targetSrc = thumb.getAttribute('data-src');
        const mainImg = document.getElementById('modalMainImg');
        if (mainImg) mainImg.src = targetSrc;
        modalContainer.querySelectorAll('.modal-thumb').forEach(t => t.classList.remove('active'));
        thumb.classList.add('active');
      });
    });

    document.getElementById('btnCloseProductModal').addEventListener('click', () => {
      modalOverlay.classList.remove('open');
    });

    document.getElementById('btnModalAddToCart').addEventListener('click', () => {
      addToCart(product.code);
      modalOverlay.classList.remove('open');
    });
  }

  // --- Google Flow Style Video Commercial Spotlight Switcher ---
  const VIDEO_SPOTS = {
    ashwagandha: {
      code: 'W45B',
      title: 'Featured Spot: Ashwagandha Herbal Coffee',
      badge: 'ADAPTOGENIC ENERGY & FOCUS',
      heading: 'Ashwagandha Herbal Coffee',
      desc: 'Organic Ashwagandha root extract blended with gourmet roast coffee. Delivers smooth morning focus, reduces stress cortisol, and sustains energy without jitters or acidity.',
      price: 'R 351',
      img: 'assets/products/teas_and_functional_drinks/IMG_3566.jpg',
      chapter: 'Chapter 1 of 4 • Ashwagandha Coffee',
      btnId: 'btnSpotAshwagandha'
    },
    ganoderma: {
      code: 'W45',
      title: 'Featured Spot: Reishi Ganoderma Coffee',
      badge: 'IMMUNE PROTECTION & REISHI VITALITY',
      heading: 'Ganoderma Herbal Coffee',
      desc: 'Rich gourmet coffee enriched with concentrated Red Reishi (Ganoderma lucidum) mushroom extract. Protects stomach lining, alkalises acidity, and fortifies immune T-cells.',
      price: 'R 351',
      img: 'assets/products/teas_and_functional_drinks/IMG_3570.jpg',
      chapter: 'Chapter 2 of 4 • Reishi Ganoderma Coffee',
      btnId: 'btnSpotGanoderma'
    },
    cordyceps: {
      code: 'W01',
      title: 'Featured Spot: Cordyceps Plus Capsule',
      badge: 'CELLULAR STAMINA & LUNG HEALTH',
      heading: 'Cordyceps Plus Capsule',
      desc: 'Pure Cordyceps sinensis mycelium extract. Enhances cellular ATP energy production, increases lung oxygenation, and rebuilds kidney essence for deep physical endurance.',
      price: 'R 390',
      img: 'assets/products/supplements_and_nutrition/IMG_3519.jpg',
      chapter: 'Chapter 3 of 4 • Cordyceps Plus',
      btnId: 'btnSpotCordyceps'
    },
    proslim: {
      code: 'W10',
      title: 'Featured Spot: Pro-Slim Tea',
      badge: 'METABOLIC SPEED & FAT DETOX',
      heading: 'Pro-Slim Herbal Tea',
      desc: 'Folium Nelumbinis, Semen Cassiae, and Green Tea blend. Accelerates metabolic fat burning, curbs appetite, and flushes dietary lipid deposits naturally.',
      price: 'R 234',
      img: 'assets/products/teas_and_functional_drinks/IMG_3527.jpg',
      chapter: 'Chapter 4 of 4 • Pro-Slim Tea',
      btnId: 'btnSpotProslim'
    }
  };

  let currentSpotKey = 'ashwagandha';
  let videoTimer = null;
  let isVideoPlaying = true;

  window.switchVideoSpotlight = function(spotKey) {
    const spot = VIDEO_SPOTS[spotKey];
    if (!spot) return;

    currentSpotKey = spotKey;

    const titleEl = document.getElementById('videoSpotlightTitle');
    const badgeEl = document.getElementById('videoBadge');
    const headingEl = document.getElementById('videoHeading');
    const descEl = document.getElementById('videoDesc');
    const priceEl = document.getElementById('videoPrice');
    const imgEl = document.getElementById('videoImg');
    const chapterEl = document.getElementById('videoChapterText');
    const btnAdd = document.getElementById('btnVideoAdd');
    const btnWa = document.getElementById('btnVideoWa');

    if (titleEl) titleEl.textContent = spot.title;
    if (badgeEl) badgeEl.textContent = spot.badge;
    if (headingEl) headingEl.textContent = spot.heading;
    if (descEl) descEl.textContent = spot.desc;
    if (priceEl) priceEl.textContent = spot.price;
    if (imgEl) {
      imgEl.style.transform = 'scale(0.85)';
      imgEl.src = spot.img;
      setTimeout(() => { imgEl.style.transform = 'scale(1.05)'; }, 100);
    }
    if (chapterEl) chapterEl.textContent = spot.chapter;
    if (btnAdd) {
      btnAdd.textContent = `+ Add to Bag (${spot.price})`;
      btnAdd.onclick = () => addToCart(spot.code);
    }
    if (btnWa) {
      btnWa.href = `https://wa.me/${SHOP_INFO.whatsappNumber}?text=Hi,%20I%20saw%20the%20${encodeURIComponent(spot.heading)}%20video%20ad%20and%20want%20to%20order%20for%20${spot.price}.`;
    }

    document.querySelectorAll('#videoChapterBar .filter-pill').forEach(b => b.classList.remove('active'));
    const activeBtn = document.getElementById(spot.btnId);
    if (activeBtn) activeBtn.classList.add('active');
  };

  window.toggleVideoAutoPlay = function() {
    const btn = document.getElementById('btnVideoPlayPause');
    if (isVideoPlaying) {
      clearInterval(videoTimer);
      isVideoPlaying = false;
      if (btn) btn.textContent = '▶️ Play Showcase';
      showToast('Video commercial paused');
    } else {
      startVideoAutoPlay();
      isVideoPlaying = true;
      if (btn) btn.textContent = '⏸️ Pause Showcase';
      showToast('Video commercial playing');
    }
  };

  function startVideoAutoPlay() {
    const keys = Object.keys(VIDEO_SPOTS);
    clearInterval(videoTimer);
    videoTimer = setInterval(() => {
      const idx = keys.indexOf(currentSpotKey);
      const nextIdx = (idx + 1) % keys.length;
      switchVideoSpotlight(keys[nextIdx]);
    }, 6000);
  }

  // --- Shop by Solution (15 Official Packages from INH.pdf) ---
  function renderHealthGoals() {
    const container = document.getElementById('healthGoalsGrid');
    if (!container) return;

    let html = '';
    Object.keys(HEALTH_GOALS_MAP).forEach(key => {
      const goal = HEALTH_GOALS_MAP[key];
      html += `
        <button class="goal-chip ${state.selectedGoal === key ? 'active' : ''}" data-goal="${key}">
          <span class="goal-chip-icon">${goal.icon || '🌿'}</span>
          <div style="display: flex; flex-direction: column; text-align: left;">
            <span style="font-weight: 700;">${goal.title}</span>
            <span style="font-size: 0.74rem; font-weight: 500; color: var(--ww-text-sub); opacity: 0.85;">${goal.subtitle || ''}</span>
          </div>
        </button>
      `;
    });

    container.innerHTML = html;

    container.querySelectorAll('.goal-chip').forEach(btn => {
      btn.addEventListener('click', () => {
        const goalKey = btn.getAttribute('data-goal');
        if (state.selectedGoal === goalKey) {
          state.selectedGoal = null;
          document.getElementById('remedyResults').style.display = 'none';
        } else {
          state.selectedGoal = goalKey;
          showGoalResults(goalKey);
        }
        renderHealthGoals();
      });
    });
  }

  function showGoalResults(goalKey) {
    const resultsContainer = document.getElementById('remedyResults');
    const goal = HEALTH_GOALS_MAP[goalKey];
    if (!resultsContainer || !goal) return;

    const matchedProducts = PRODUCTS_DATA.filter(p => goal.products.includes(p.code));

    let html = `
      <div class="remedy-results-header">
        <div>
          <span style="font-size: 0.78rem; font-weight: 800; color: var(--ww-green); text-transform: uppercase; letter-spacing: 0.06em;">Recommended Herbal Protocol</span>
          <h3 class="remedy-results-title">${goal.title} Regimen</h3>
          <p style="font-size: 0.9rem; color: var(--ww-text-sub); margin-top: 0.25rem;">${goal.description}</p>
        </div>
        <button class="btn-secondary" style="padding: 0.5rem 1rem; font-size: 0.85rem;" id="btnCloseGoalResults">✕ Clear Matcher</button>
      </div>

      <div class="remedy-results-grid">
    `;

    matchedProducts.forEach(p => {
      html += `
        <div class="product-card" data-code="${p.code}">
          <div class="product-card-top">
            <span class="product-badge">${p.badge || 'Certified Herbal'}</span>
            <span class="product-code">${p.code}</span>
          </div>

          <div class="product-card-image-wrap" data-code="${p.code}">
            <img src="${p.image}" alt="${p.name}" class="product-card-image" onerror="this.src='assets/logo.jpg'">
          </div>

          <div class="product-card-body">
            <span class="product-card-category">${p.categoryName}</span>
            <h4 class="product-card-title" data-code="${p.code}">${p.name}</h4>
            <div class="product-card-spec">${p.spec}</div>
            <p class="product-card-desc">${p.description}</p>
            
            <div class="product-card-footer">
              <div class="product-card-price">R ${p.price.toLocaleString()}</div>
              <div class="product-card-actions">
                <button class="btn-card-add" data-code="${p.code}">+ Add</button>
              </div>
            </div>
          </div>
        </div>
      `;
    });

    html += `</div>`;
    resultsContainer.innerHTML = html;
    resultsContainer.style.display = 'block';

    resultsContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    document.getElementById('btnCloseGoalResults').addEventListener('click', () => {
      state.selectedGoal = null;
      resultsContainer.style.display = 'none';
      renderHealthGoals();
    });

    resultsContainer.querySelectorAll('.btn-card-add').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        addToCart(btn.getAttribute('data-code'));
      });
    });

    resultsContainer.querySelectorAll('.product-card-image-wrap, .product-card-title').forEach(el => {
      el.addEventListener('click', () => {
        const code = el.getAttribute('data-code') || el.closest('.product-card').getAttribute('data-code');
        openProductModal(code);
      });
    });
  }

  // --- Consultation Form Handler ---
  function initializeBookingForm() {
    const form = document.getElementById('consultationBookingForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('bookName').value.trim();
      const phone = document.getElementById('bookPhone').value.trim();
      const service = document.getElementById('bookService').value;
      const date = document.getElementById('bookDate').value;
      const time = document.getElementById('bookTime').value;
      const notes = document.getElementById('bookNotes').value.trim();

      let msg = `*APPOINTMENT BOOKING — INNER HEALTH CONSULTATION*\n`;
      msg += `----------------------------------------\n`;
      msg += `*Patient Name:* ${name}\n`;
      msg += `*Contact Phone:* ${phone}\n`;
      msg += `*Service Requested:* ${service}\n`;
      msg += `*Preferred Date:* ${date}\n`;
      msg += `*Preferred Time Slot:* ${time}\n`;
      msg += `*Consultation & Scan Fee:* R 450 ZAR (Payment at Shop)\n`;
      msg += `*Clinic Location:* Office 420 Esselen Towers, 202 Robert Sobukwe St, Pretoria\n`;
      if (notes) msg += `*Symptoms / Notes:* ${notes}\n`;
      msg += `----------------------------------------\n`;
      msg += `_Please confirm my appointment slot on WhatsApp._`;

      const waUrl = `https://wa.me/${SHOP_INFO.whatsappNumber}?text=${encodeURIComponent(msg)}`;
      window.open(waUrl, '_blank');
      showToast('Redirecting to WhatsApp to confirm your appointment...');
    });
  }

  // --- Toast Notification ---
  function showToast(message) {
    let toast = document.getElementById('toastNotification');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'toastNotification';
      toast.className = 'toast-msg';
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 3000);
  }

  // --- Mobile Menu Drawer ---
  function initializeMobileMenu() {
    const toggle = document.getElementById('mobileMenuToggle');
    const overlay = document.getElementById('mobileNavOverlay');
    const drawer = document.getElementById('mobileNavDrawer');
    const closeBtn = document.getElementById('mobileNavClose');

    if (!toggle || !drawer || !overlay) return;

    function openMobileNav() {
      drawer.classList.add('open');
      overlay.classList.add('open');
      document.body.style.overflow = 'hidden';
    }

    function closeMobileNav() {
      drawer.classList.remove('open');
      overlay.classList.remove('open');
      document.body.style.overflow = '';
    }

    toggle.addEventListener('click', openMobileNav);
    if (closeBtn) closeBtn.addEventListener('click', closeMobileNav);
    overlay.addEventListener('click', closeMobileNav);

    document.querySelectorAll('.mobile-nav-link').forEach(link => {
      link.addEventListener('click', closeMobileNav);
    });
  }

  // --- App Initialization ---
  document.addEventListener('DOMContentLoaded', () => {
    initializeProductImages();
    renderCatalog();
    renderHealthGoals();
    updateCartUI();
    initializeBookingForm();
    initializeMobileMenu();
    startVideoAutoPlay();

    // Live search in header (synchronizes with catalog search)
    const headerSearch = document.getElementById('headerSearchInput');
    const catalogSearch = document.getElementById('catalogSearchInput');

    if (headerSearch) {
      headerSearch.addEventListener('input', (e) => {
        state.searchQuery = e.target.value;
        if (catalogSearch) catalogSearch.value = e.target.value;
        renderCatalog();
        if (e.target.value.trim().length > 0) {
          const catalogSec = document.getElementById('catalogSection');
          if (catalogSec) catalogSec.scrollIntoView({ behavior: 'smooth' });
        }
      });
    }

    if (catalogSearch) {
      catalogSearch.addEventListener('input', (e) => {
        state.searchQuery = e.target.value;
        if (headerSearch) headerSearch.value = e.target.value;
        renderCatalog();
      });
    }

    // Filter Pills
    document.querySelectorAll('.filter-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        state.activeCategory = pill.getAttribute('data-category');
        updateFilterPills();
        renderCatalog();
      });
    });

    // Sub-Navigation category links
    document.querySelectorAll('.category-subnav-link').forEach(link => {
      link.addEventListener('click', (e) => {
        const cat = link.getAttribute('data-cat');
        if (cat) {
          e.preventDefault();
          state.activeCategory = cat;
          updateFilterPills();
          renderCatalog();
          const catalogSec = document.getElementById('catalogSection');
          if (catalogSec) catalogSec.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });

    // Category slider cards
    document.querySelectorAll('.category-card').forEach(card => {
      card.addEventListener('click', () => {
        state.activeCategory = card.getAttribute('data-category');
        updateFilterPills();
        renderCatalog();
        const catalogSec = document.getElementById('catalogSection');
        if (catalogSec) catalogSec.scrollIntoView({ behavior: 'smooth' });
      });
    });

    // Sort selector
    const sortSelect = document.getElementById('catalogSortSelect');
    if (sortSelect) {
      sortSelect.addEventListener('change', (e) => {
        state.sortBy = e.target.value;
        renderCatalog();
      });
    }

    // Cart Drawer Toggle
    const btnHeaderCart = document.getElementById('btnHeaderCart');
    const cartOverlay = document.getElementById('cartDrawerOverlay');
    const btnCloseCart = document.getElementById('btnCloseCart');
    const btnCheckout = document.getElementById('btnCartWaCheckout');

    if (btnHeaderCart && cartOverlay) {
      btnHeaderCart.addEventListener('click', () => {
        cartOverlay.classList.add('open');
      });
    }

    if (btnCloseCart && cartOverlay) {
      btnCloseCart.addEventListener('click', () => {
        cartOverlay.classList.remove('open');
      });
    }

    if (cartOverlay) {
      cartOverlay.addEventListener('click', (e) => {
        if (e.target === cartOverlay) cartOverlay.classList.remove('open');
      });
    }

    if (btnCheckout) {
      btnCheckout.addEventListener('click', checkoutViaWhatsApp);
    }

    // Close product modal on overlay click
    const productModalOverlay = document.getElementById('productModalOverlay');
    if (productModalOverlay) {
      productModalOverlay.addEventListener('click', (e) => {
        if (e.target === productModalOverlay) {
          productModalOverlay.classList.remove('open');
        }
      });
    }
  });

})();
