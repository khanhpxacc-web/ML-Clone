module.exports = [
"[project]/src/app/favicon.ico.mjs { IMAGE => \"[project]/src/app/favicon.ico (static in ecmascript, tag client)\" } [app-rsc] (structured image object, ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/src/app/favicon.ico.mjs { IMAGE => \"[project]/src/app/favicon.ico (static in ecmascript, tag client)\" } [app-rsc] (structured image object, ecmascript)"));
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[project]/src/app/layout.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/src/app/layout.tsx [app-rsc] (ecmascript)"));
}),
"[project]/src/app/loading.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/src/app/loading.tsx [app-rsc] (ecmascript)"));
}),
"[project]/src/app/not-found.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/src/app/not-found.tsx [app-rsc] (ecmascript)"));
}),
"[project]/src/data/mockData.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "areaRanges",
    ()=>areaRanges,
    "cities",
    ()=>cities,
    "districts",
    ()=>districts,
    "news",
    ()=>news,
    "priceRanges",
    ()=>priceRanges,
    "projects",
    ()=>projects,
    "properties",
    ()=>properties,
    "propertyTypes",
    ()=>propertyTypes
]);
const properties = [
    {
        id: "1",
        title: "Căn hộ cao cấp 3 phòng ngủ tại Vinhomes Central Park",
        price: 4500000000,
        priceType: "total",
        area: 95,
        bedrooms: 3,
        bathrooms: 2,
        address: "208 Nguyễn Hữu Cảnh",
        district: "Bình Thạnh",
        city: "TP. Hồ Chí Minh",
        type: "apartment",
        transactionType: "sale",
        thumbnail: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800",
        images: [
            "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800",
            "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800",
            "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800"
        ],
        description: "Căn hộ cao cấp với đầy đủ nội thất, view sông Sài Gòn tuyệt đẹp. Tiện ích đầy đủ: hồ bơi, gym, công viên...",
        features: [
            "Nội thất đầy đủ",
            "View sông",
            "Hồ bơi",
            "Gym",
            "Bảo vệ 24/7",
            "Thang máy"
        ],
        contactName: "Nguyễn Văn A",
        contactPhone: "0901234567",
        createdAt: "2026-02-01",
        isFeatured: true
    },
    {
        id: "2",
        title: "Nhà phố mặt tiền đường Nguyễn Văn Trỗi, Phú Nhuận",
        price: 8500000000,
        priceType: "total",
        area: 120,
        bedrooms: 4,
        bathrooms: 3,
        address: "123 Nguyễn Văn Trỗi",
        district: "Phú Nhuận",
        city: "TP. Hồ Chí Minh",
        type: "house",
        transactionType: "sale",
        thumbnail: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800",
        images: [
            "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800",
            "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800"
        ],
        description: "Nhà phố mặt tiền kinh doanh sầm uất, kết cấu 1 trệt 2 lầu, vị trí đắc địa.",
        features: [
            "Mặt tiền kinh doanh",
            "Hẻm xe hơi",
            "Sổ hồng riêng",
            "Kết cấu 1 trệt 2 lầu"
        ],
        contactName: "Trần Thị B",
        contactPhone: "0912345678",
        createdAt: "2026-01-28",
        isFeatured: true
    },
    {
        id: "3",
        title: "Căn hộ studio cho thuê tại Quận 1, gần phố đi bộ Nguyễn Huệ",
        price: 8000000,
        priceType: "per_month",
        area: 45,
        bedrooms: 1,
        bathrooms: 1,
        address: "25 Lê Lợi",
        district: "Quận 1",
        city: "TP. Hồ Chí Minh",
        type: "apartment",
        transactionType: "rent",
        thumbnail: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800",
        images: [
            "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800",
            "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?w=800"
        ],
        description: "Căn hộ studio full nội thất, ngay trung tâm Quận 1, đi bộ ra phố đi bộ Nguyễn Huệ.",
        features: [
            "Full nội thất",
            "Ban công",
            "Máy giặt riêng",
            "Tủ lạnh",
            "Máy lạnh"
        ],
        contactName: "Lê Văn C",
        contactPhone: "0923456789",
        createdAt: "2026-02-03",
        isFeatured: false
    },
    {
        id: "4",
        title: "Biệt thự compound Thảo Điền, Quận 2",
        price: 25000000000,
        priceType: "total",
        area: 300,
        bedrooms: 5,
        bathrooms: 4,
        address: "15 Đường số 10",
        district: "Thảo Điền",
        city: "TP. Hồ Chí Minh",
        type: "villa",
        transactionType: "sale",
        thumbnail: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800",
        images: [
            "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800",
            "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800"
        ],
        description: "Biệt thự sang trọng trong khu compound an ninh 24/7, có hồ bơi riêng và sân vườn rộng.",
        features: [
            "Hồ bơi riêng",
            "Sân vườn 200m²",
            "Garage 2 xe",
            "An ninh 24/7",
            "Compound cao cấp"
        ],
        contactName: "Phạm Thị D",
        contactPhone: "0934567890",
        createdAt: "2026-01-25",
        isFeatured: true
    },
    {
        id: "5",
        title: "Đất nền dự án Long Hậu, Long An",
        price: 1200000000,
        priceType: "total",
        area: 100,
        bedrooms: 0,
        bathrooms: 0,
        address: "Khu dân cư Long Hậu",
        district: "Cần Giuộc",
        city: "Long An",
        type: "land",
        transactionType: "sale",
        thumbnail: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800",
        images: [
            "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800"
        ],
        description: "Đất nền thổ cư 100%, sổ hồng riêng, cơ sở hạ tầng hoàn thiện, gần KCN Long Hậu.",
        features: [
            "Sổ hồng riêng",
            "Thổ cư 100%",
            "Đường nhựa 12m",
            "Cơ sở hạ tầng hoàn thiện"
        ],
        contactName: "Hoàng Văn E",
        contactPhone: "0945678901",
        createdAt: "2026-02-04",
        isFeatured: false
    },
    {
        id: "6",
        title: "Văn phòng cho thuê tại tòa nhà Bitexco Financial Tower",
        price: 50000000,
        priceType: "per_month",
        area: 150,
        bedrooms: 0,
        bathrooms: 2,
        address: "2 Hải Triều",
        district: "Quận 1",
        city: "TP. Hồ Chí Minh",
        type: "office",
        transactionType: "rent",
        thumbnail: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800",
        images: [
            "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800",
            "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800"
        ],
        description: "Văn phòng hạng A tại tòa nhà biểu tượng của TP.HCM, view 360 độ thành phố.",
        features: [
            "View 360 độ",
            "Hệ thống điều hòa trung tâm",
            "Bảo vệ 24/7",
            "Thang máy tốc độ cao",
            "Hầm để xe rộng"
        ],
        contactName: "Vũ Thị F",
        contactPhone: "0956789012",
        createdAt: "2026-01-30",
        isFeatured: true
    }
];
const projects = [
    {
        id: "1",
        name: "Vinhomes Grand Park",
        developer: "Vingroup",
        address: "Nguyễn Xiển",
        district: "Quận 9",
        city: "TP. Hồ Chí Minh",
        thumbnail: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800",
        images: [
            "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800",
            "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800"
        ],
        description: "Đại đô thị thông minh với quy mô 271ha, công viên trung tâm 36ha, trường học Vinschool, TTTM Vincom...",
        totalArea: "271 ha",
        totalUnits: 40000,
        priceRange: "2 - 6 tỷ",
        status: "selling",
        propertyTypes: [
            "Căn hộ",
            "Shophouse",
            "Biệt thự"
        ],
        features: [
            "Công viên 36ha",
            "Trường Vinschool",
            "Vincom",
            "Bệnh viện Vinmec",
            "Smart City"
        ],
        startDate: "2019",
        endDate: "2025"
    },
    {
        id: "2",
        name: "The Global City",
        developer: "Masterise Homes",
        address: "Đường Đỗ Xuân Hợp",
        district: "An Phú",
        city: "TP. Hồ Chí Minh",
        thumbnail: "https://images.unsplash.com/photo-1577495508048-b635879837f1?w=800",
        images: [
            "https://images.unsplash.com/photo-1577495508048-b635879837f1?w=800"
        ],
        description: "Khu đô thị quốc tế với kiến trúc độc đáo, trung tâm thương mại lớn nhất Đông Nam Á.",
        totalArea: "117 ha",
        totalUnits: 10000,
        priceRange: "8 - 30 tỷ",
        status: "selling",
        propertyTypes: [
            "Căn hộ",
            "Nhà phố",
            "Biệt thự"
        ],
        features: [
            "TTM lớn nhất ĐNÁ",
            "Công viên trung tâm",
            "Kênh đào",
            "Trường học quốc tế",
            "Bến du thuyền"
        ],
        startDate: "2022",
        endDate: "2027"
    },
    {
        id: "3",
        name: "Grand Marina Saigon",
        developer: "Masterise Homes",
        address: "2 Tôn Đức Thắng",
        district: "Quận 1",
        city: "TP. Hồ Chí Minh",
        thumbnail: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800",
        images: [
            "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800"
        ],
        description: "Căn hộ hàng hiệu Marriott đầu tiên tại Việt Nam, vị trí kim cương bên bến Bạch Đằng.",
        totalArea: "2 ha",
        totalUnits: 800,
        priceRange: "15 - 100 tỷ",
        status: "handed_over",
        propertyTypes: [
            "Căn hộ hàng hiệu"
        ],
        features: [
            "Marriott Hotel",
            "Bể bơi vô cực",
            "Spa",
            "Nhà hàng 5 sao",
            "Dịch vụ concierge"
        ],
        startDate: "2020",
        endDate: "2024"
    }
];
const news = [
    {
        id: "1",
        title: "Thị trường bất động sản 2026: Xu hướng phục hồi rõ nét",
        excerpt: "Các chuyên gia dự báo thị trường BĐS năm 2026 sẽ có nhiều tín hiệu tích cực nhờ chính sách hỗ trợ từ Chính phủ.",
        content: "Nội dung chi tiết bài viết...",
        thumbnail: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800",
        category: "Thị trường",
        author: "Nguyễn Văn A",
        createdAt: "2026-02-05",
        views: 15234
    },
    {
        id: "2",
        title: "5 khu vực bất động sản tăng giá mạnh nhất TP.HCM",
        excerpt: "Quận 2, Quận 9, Bình Thạnh, Thủ Đức và Quận 7 là những khu vực ghi nhận mức tăng giá ấn tượng.",
        content: "Nội dung chi tiết bài viết...",
        thumbnail: "https://images.unsplash.com/photo-1448630360428-65456885c650?w=800",
        category: "Phân tích",
        author: "Trần Thị B",
        createdAt: "2026-02-04",
        views: 12345
    },
    {
        id: "3",
        title: "Hướng dẫn thủ tục mua bán nhà đất chi tiết nhất 2026",
        excerpt: "Từ chuẩn bị hồ sơ đến khi sang tên sổ đỏ, những điều cần biết khi giao dịch bất động sản.",
        content: "Nội dung chi tiết bài viết...",
        thumbnail: "https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=800",
        category: "Pháp lý",
        author: "Lê Văn C",
        createdAt: "2026-02-03",
        views: 9876
    },
    {
        id: "4",
        title: "Những dự án hạ tầng giao thông sắp khởi công tại Hà Nội",
        excerpt: "Hàng loạt dự án đường sắt đô thị, đường vành đai sẽ được khởi công trong năm 2026.",
        content: "Nội dung chi tiết bài viết...",
        thumbnail: "https://images.unsplash.com/photo-1518005052357-e9871951f3a2?w=800",
        category: "Hạ tầng",
        author: "Phạm Thị D",
        createdAt: "2026-02-02",
        views: 8765
    }
];
const propertyTypes = [
    {
        id: "apartment",
        name: "Căn hộ",
        icon: "Building2"
    },
    {
        id: "house",
        name: "Nhà phố",
        icon: "Home"
    },
    {
        id: "villa",
        name: "Biệt thự",
        icon: "Castle"
    },
    {
        id: "land",
        name: "Đất nền",
        icon: "MapPin"
    },
    {
        id: "office",
        name: "Văn phòng",
        icon: "Building"
    },
    {
        id: "shop",
        name: "Mặt bằng",
        icon: "Store"
    }
];
const cities = [
    "TP. Hồ Chí Minh",
    "Hà Nội",
    "Đà Nẵng",
    "Nha Trang",
    "Hải Phòng",
    "Cần Thơ",
    "Bình Dương",
    "Đồng Nai"
];
const districts = {
    "TP. Hồ Chí Minh": [
        "Quận 1",
        "Quận 2",
        "Quận 3",
        "Quận 4",
        "Quận 5",
        "Quận 6",
        "Quận 7",
        "Quận 8",
        "Quận 9",
        "Quận 10",
        "Quận 11",
        "Quận 12",
        "Bình Thạnh",
        "Gò Vấp",
        "Phú Nhuận",
        "Tân Bình",
        "Tân Phú",
        "Thủ Đức",
        "Bình Tân",
        "Củ Chi",
        "Hóc Môn",
        "Bình Chánh",
        "Nhà Bè",
        "Cần Giờ"
    ],
    "Hà Nội": [
        "Ba Đình",
        "Hoàn Kiếm",
        "Tây Hồ",
        "Long Biên",
        "Cầu Giấy",
        "Đống Đa",
        "Hai Bà Trưng",
        "Hoàng Mai",
        "Thanh Xuân",
        "Hà Đông",
        "Bắc Từ Liêm",
        "Nam Từ Liêm"
    ]
};
const priceRanges = [
    {
        id: "1",
        label: "Dưới 1 tỷ",
        min: 0,
        max: 1000000000
    },
    {
        id: "2",
        label: "1 - 3 tỷ",
        min: 1000000000,
        max: 3000000000
    },
    {
        id: "3",
        label: "3 - 5 tỷ",
        min: 3000000000,
        max: 5000000000
    },
    {
        id: "4",
        label: "5 - 10 tỷ",
        min: 5000000000,
        max: 10000000000
    },
    {
        id: "5",
        label: "10 - 20 tỷ",
        min: 10000000000,
        max: 20000000000
    },
    {
        id: "6",
        label: "Trên 20 tỷ",
        min: 20000000000,
        max: Infinity
    }
];
const areaRanges = [
    {
        id: "1",
        label: "Dưới 50 m²",
        min: 0,
        max: 50
    },
    {
        id: "2",
        label: "50 - 100 m²",
        min: 50,
        max: 100
    },
    {
        id: "3",
        label: "100 - 200 m²",
        min: 100,
        max: 200
    },
    {
        id: "4",
        label: "200 - 500 m²",
        min: 200,
        max: 500
    },
    {
        id: "5",
        label: "Trên 500 m²",
        min: 500,
        max: Infinity
    }
];
}),
"[project]/src/app/properties/[id]/client.tsx [app-rsc] (client reference proxy) <module evaluation>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PropertyDetailClient",
    ()=>PropertyDetailClient
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const PropertyDetailClient = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call PropertyDetailClient() from the server but PropertyDetailClient is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/app/properties/[id]/client.tsx <module evaluation>", "PropertyDetailClient");
}),
"[project]/src/app/properties/[id]/client.tsx [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PropertyDetailClient",
    ()=>PropertyDetailClient
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const PropertyDetailClient = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call PropertyDetailClient() from the server but PropertyDetailClient is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/app/properties/[id]/client.tsx", "PropertyDetailClient");
}),
"[project]/src/app/properties/[id]/client.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$properties$2f5b$id$5d2f$client$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__$3c$module__evaluation$3e$__ = __turbopack_context__.i("[project]/src/app/properties/[id]/client.tsx [app-rsc] (client reference proxy) <module evaluation>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$properties$2f5b$id$5d2f$client$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/src/app/properties/[id]/client.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$properties$2f5b$id$5d2f$client$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/src/app/properties/[id]/page.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>PropertyDetailPage,
    "generateStaticParams",
    ()=>generateStaticParams
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$mockData$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/mockData.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$properties$2f5b$id$5d2f$client$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/properties/[id]/client.tsx [app-rsc] (ecmascript)");
;
;
;
function generateStaticParams() {
    return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$mockData$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["properties"].map((property)=>({
            id: property.id
        }));
}
function PropertyDetailPage({ params }) {
    const property = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$mockData$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["properties"].find((p)=>p.id === params.id);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$properties$2f5b$id$5d2f$client$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PropertyDetailClient"], {
        property: property
    }, void 0, false, {
        fileName: "[project]/src/app/properties/[id]/page.tsx",
        lineNumber: 13,
        columnNumber: 10
    }, this);
}
}),
"[project]/src/app/properties/[id]/page.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/src/app/properties/[id]/page.tsx [app-rsc] (ecmascript)"));
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__3b6833d9._.js.map