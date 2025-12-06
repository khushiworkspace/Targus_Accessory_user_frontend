import { CategoryFilterConfig, FilterConfigurations } from './filterType';

export const filterConfigurations: FilterConfigurations = {
  // ===== DOCKING STATION =====
    // 'docking station': {
    //     categoryId: 'docking-station',
    //     categoryName: 'Docking Station',
    //     subFilters: [
    //         {
    //             id: 'dockType',
    //             title: 'By Dock Type',
    //             type: 'checkbox',
    //             options: ['Portable', 'Desktop']
    //         },
    //         {
    //             id: 'dockTechnology',
    //             title: 'By Dock Technology',
    //             type: 'checkbox',
    //             options: ['Alternate mode', 'Universal', 'Hybrid', 'Thunderbolt']
    //         },
    //         {
    //             id: 'hostConnection',
    //             title: 'By Host Connection',
    //             type: 'checkbox',
    //             options: ['USB-A', 'USB-C']
    //         },
    //         {
    //             id: 'displayConnection',
    //             title: 'By Display Connection',
    //             type: 'checkbox',
    //             options: ['HDMI', 'DisplayPort', 'USB-C video out']
    //         },
    //         {
    //             id: 'numberOfDisplays',
    //             title: 'By Number of Displays',
    //             type: 'checkbox',
    //             options: ['1 display', '2 displays', '3 displays', '4 displays']
    //         },
    //         {
    //             id: 'chargingOutput',
    //             title: 'By Charging Output',
    //             type: 'checkbox',
    //             options: [
    //                 '60W charging',
    //                 '65W charging',
    //                 '100W charging',
    //                 '140W charging',
    //                 '85W pass-through',
    //                 '100W pass-through',
    //                 '140W pass-through'
    //             ]
    //         },
    //         {
    //             id: 'additionalFeatures',
    //             title: 'Additional Features',
    //             type: 'checkbox',
    //             options: ['SD card reader', 'KVM', 'Audio in/out', 'MiraLogic (smart dock)']
    //         },
    //         {
    //             id: 'price',
    //             title: 'By Price (if available)',
    //             type: 'checkbox',
    //             collapsed: true,
    //             options: [] // Will be populated dynamically based on available products
    //         },
    //         {
    //             id: 'ratings',
    //             title: 'By Ratings (if available)',
    //             type: 'checkbox',
    //             collapsed: true,
    //             options: [] // Will be populated dynamically based on available products
    //         }
    //     ]
    // },


  // ===== PRIVACY FILTER =====
    // 'privacy filter': {
    //     categoryId: 'privacy-filter',
    //     categoryName: 'Privacy Filter',
    //     subFilters: [
    //         {
    //             id: 'productType',
    //             title: 'By Product Type',
    //             type: 'checkbox',
    //             options: ['4Vu™ privacy screen', '4Vu™ Magnetic privacy screen', 'Tempered glass']
    //         },
    //         {
    //             id: 'screenSize',
    //             title: 'By Screen Size',
    //             type: 'checkbox',
    //             options: [] // Will be populated dynamically based on available products
    //         },
    //         {
    //             id: 'aspectRatio',
    //             title: 'By Aspect Ratio',
    //             type: 'checkbox',
    //             options: [] // Will be populated dynamically based on available products
    //         },
    //         {
    //             id: 'additionalFeatures',
    //             title: 'Additional Features',
    //             type: 'checkbox',
    //             options: ['Anti-microbial', 'Edge-to-edge']
    //         }
    //     ]
    // },


  // ===== CHARGER =====
//   'charger': {
//     categoryId: 'charger',
//     categoryName: 'Charger',
//     subFilters: [
//       {
//         id: 'brand',
//         title: 'Brand',
//         type: 'checkbox',
//         options: ['Targus', 'Anker', 'Belkin']
//       },
//       {
//         id: 'wattage',
//         title: 'Wattage',
//         type: 'checkbox',
//         options: ['Up to 30W', '30W-65W', '65W-100W', '100W-140W', '140W+']
//       },
//       {
//         id: 'portType',
//         title: 'Port Type',
//         type: 'checkbox',
//         options: ['USB-C', 'USB-A', 'Multi-Port', 'Laptop DC']
//       },
//       {
//         id: 'portCount',
//         title: 'Number of Ports',
//         type: 'checkbox',
//         options: ['1', '2', '3', '4+']
//       },
//       {
//         id: 'features',
//         title: 'Features',
//         type: 'checkbox',
//         options: ['GaN Technology', 'Foldable Plug', 'Travel Adapter', 'Fast Charging', 'PD Support']
//       }
//     ]
//   },

  // ===== SECURITY LOCKS =====
//   'security locks': {
//     categoryId: 'security-locks',
//     categoryName: 'Security Locks',
//     subFilters: [
//       {
//         id: 'brand',
//         title: 'Brand',
//         type: 'checkbox',
//         options: ['Targus', 'Kensington', 'Noble']
//       },
//       {
//         id: 'lockType',
//         title: 'Lock Type',
//         type: 'checkbox',
//         options: ['Keyed', 'Combination', 'Keyed Alike', 'Master Keyed']
//       },
//       {
//         id: 'cableLength',
//         title: 'Cable Length',
//         type: 'checkbox',
//         options: ['4-6 ft', '6-8 ft', '8+ ft']
//       },
//       {
//         id: 'slotType',
//         title: 'Slot Type',
//         type: 'checkbox',
//         options: ['Standard Slot', 'Nano Slot', 'Wedge Slot', 'Universal']
//       }
//     ]
//   },

  // ===== LAPTOP CASES =====
//   'laptop cases': {
//     categoryId: 'laptop-cases',
//     categoryName: 'Laptop Cases',
//     subFilters: [
//       {
//         id: 'brand',
//         title: 'Brand',
//         type: 'checkbox',
//         options: ['Targus', 'Samsonite', 'Case Logic']
//       },
//       {
//         id: 'size',
//         title: 'Laptop Size',
//         type: 'checkbox',
//         options: ['11"-13"', '14"-15"', '15.6"-17"', '17"+']
//       },
//       {
//         id: 'caseType',
//         title: 'Case Type',
//         type: 'checkbox',
//         options: ['Sleeve', 'Backpack', 'Briefcase', 'Messenger', 'Rolling']
//       },
//       {
//         id: 'material',
//         title: 'Material',
//         type: 'checkbox',
//         options: ['Nylon', 'Polyester', 'Leather', 'Canvas', 'Eco-Friendly']
//       },
//       {
//         id: 'features',
//         title: 'Features',
//         type: 'checkbox',
//         options: ['Water Resistant', 'TSA Checkpoint Friendly', 'USB Port', 'RFID Protection', 'Padded']
//       }
//     ]
//   },

  // ===== TABLET CASES =====
//   'tablet cases': {
//     categoryId: 'tablet-cases',
//     categoryName: 'Tablet Cases',
//     subFilters: [
//       {
//         id: 'brand',
//         title: 'Brand',
//         type: 'checkbox',
//         options: ['Targus', 'Apple', 'Samsung']
//       },
//       {
//         id: 'tabletSize',
//         title: 'Tablet Size',
//         type: 'checkbox',
//         options: ['7"-8"', '9"-10"', '11"-12"', '12"+']
//       },
//       {
//         id: 'compatibility',
//         title: 'Compatibility',
//         type: 'checkbox',
//         options: ['iPad', 'iPad Pro', 'iPad Air', 'Surface', 'Samsung Galaxy Tab', 'Universal']
//       },
//       {
//         id: 'caseStyle',
//         title: 'Case Style',
//         type: 'checkbox',
//         options: ['Folio', 'Rugged', 'Keyboard Case', 'Sleeve', 'Stand Case']
//       },
//       {
//         id: 'features',
//         title: 'Features',
//         type: 'checkbox',
//         options: ['Auto Wake/Sleep', 'Pencil Holder', 'Rotating Stand', 'Drop Protection', 'Kickstand']
//       }
//     ]
//   }
};

// Helper function to get config by category
export const getFilterConfig = (categoryKey: string): CategoryFilterConfig | null => {
  return filterConfigurations[categoryKey.toLowerCase()] || null;
};