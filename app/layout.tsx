import type { Metadata } from "next"
import { Urbanist } from "next/font/google"
// import "@/node_modules/react-modal-video/css/modal-video.css"
import "/public/assets/css/main.css"

const urbanist = Urbanist({
	weight: ['300', '400', '500', '600', '700', '800', '900'],
	subsets: ['latin'],
	variable: "--urbanist",
	display: 'swap',
})

export const metadata: Metadata = {
	title: "Trinkoto.com | İkinci Elde Kolay ve Hızlı Satışla Arabanızı Hemen Satın",
	description: "Trinkoto.com araba sahiplerine pratik, hızlı ve güvenilir satış süreci sağlıyor. Online teklif alın, ücretsiz ekspertiz sonrası aracınızı hemen satın alalım.",
	keywords: "ikinci el araba, araba satış, araba değer hesaplama, ototrink, trinkoto",
	authors: [{ name: "MyFC YAZILIM - www.myfcyazilim.com" }],
	creator: "MyFC YAZILIM",
	publisher: "Trinkoto.com",
	robots: "index, follow",
	openGraph: {
		title: "Trinkoto.com | İkinci Elde Kolay ve Hızlı Satışla Arabanızı Hemen Satın",
		description: "Trinkoto.com araba sahiplerine pratik, hızlı ve güvenilir satış süreci sağlıyor. Online teklif alın, ücretsiz ekspertiz sonrası aracınızı hemen satın alalım.",
		url: "https://trinkoto.com",
		siteName: "Trinkoto.com",
		images: [
			{
				url: "/favicon/apple-icon-144x144.png",
				width: 144,
				height: 144,
				alt: "Trinkoto Logo",
			},
		],
		locale: "tr_TR",
		type: "website",
	},
	twitter: {
		card: "summary",
		title: "Trinkoto.com | İkinci Elde Kolay ve Hızlı Satışla Arabanızı Hemen Satın",
		description: "Trinkoto.com araba sahiplerine pratik, hızlı ve güvenilir satış süreci sağlıyor. Online teklif alın, ücretsiz ekspertiz sonrası aracınızı hemen satın alalım.",
		images: ["/favicon/apple-icon-144x144.png"],
	},
	icons: {
		icon: [
			{ url: "/favicon/favicon-16x16.png", sizes: "16x16", type: "image/png" },
			{ url: "/favicon/favicon-32x32.png", sizes: "32x32", type: "image/png" },
			{ url: "/favicon/favicon-96x96.png", sizes: "96x96", type: "image/png" },
		],
		apple: [
			{ url: "/favicon/apple-icon-57x57.png", sizes: "57x57", type: "image/png" },
			{ url: "/favicon/apple-icon-60x60.png", sizes: "60x60", type: "image/png" },
			{ url: "/favicon/apple-icon-72x72.png", sizes: "72x72", type: "image/png" },
			{ url: "/favicon/apple-icon-76x76.png", sizes: "76x76", type: "image/png" },
			{ url: "/favicon/apple-icon-114x114.png", sizes: "114x114", type: "image/png" },
			{ url: "/favicon/apple-icon-120x120.png", sizes: "120x120", type: "image/png" },
			{ url: "/favicon/apple-icon-144x144.png", sizes: "144x144", type: "image/png" },
			{ url: "/favicon/apple-icon-152x152.png", sizes: "152x152", type: "image/png" },
			{ url: "/favicon/apple-icon-180x180.png", sizes: "180x180", type: "image/png" },
		],
		other: [
			{ url: "/favicon/android-icon-192x192.png", sizes: "192x192", type: "image/png" },
		],
	},
	other: {
		"theme-color": "#2DBE67",
		"msapplication-TileColor": "#2DBE67",
		"msapplication-navbutton-color": "#2DBE67",
		"apple-mobile-web-app-status-bar-style": "#2DBE67",
		"msapplication-TileImage": "/favicon/apple-icon-144x144.png",
	},
}

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode
}>) {
	return (
		<html lang="tr">
			<head>
				<meta name="format-detection" content="telephone=no" />
				<meta name="rating" content="General" />
				<meta name="googlebot" content="index, follow" />
				<meta name="yandex-verification" content="" />
				<meta name="msvalidate.01" content="" />
				<meta name="google-site-verification" content="" />
				<link rel="canonical" href="https://trinkoto.com" />
				<link rel="preconnect" href="https://fonts.googleapis.com" />
				<link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
				<link href="https://fonts.googleapis.com/css2?family=Roboto:wght@100;300;400;500;700;900&display=swap" rel="stylesheet" />
			</head>
			<body className={`${urbanist.variable}`}>{children}</body>
		</html>
	)
}
