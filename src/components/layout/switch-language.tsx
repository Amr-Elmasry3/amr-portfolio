"use client";

import { ChevronDown } from "lucide-react";
import EG from "country-flag-icons/react/3x2/EG";
import US from "country-flag-icons/react/3x2/US";
import { useCallback, useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";

import { routing } from "@/i18n/routing";
import { getPathname, usePathname } from "@/i18n/navigation";

const flagFor = (loc: string) => {
	if (loc === "en") return <US className="w-4.5 h-auto shrink-0" />;
	if (loc === "ar") return <EG className="w-4.5 h-auto shrink-0" />;
	return null;
};

const SwitchLanguage = () => {
	const pathname = usePathname() || "/";
	const currentLocale = useLocale();
	const t1 = useTranslations("Header");

	const [open, setOpen] = useState(false);
	const ref = useRef<HTMLDivElement | null>(null);

	// A locale switch must be a full page load, not a soft navigation:
	// with Cache Components the soft navigation swaps the URL and the
	// layout's lang/dir but keeps serving the previous locale's page
	// content until a manual refresh. A hard navigation renders the new
	// locale on the server and lets the swarm build it fresh, exactly
	// like a first visit.
	const changeLocale = useCallback(
		(locale: string) => {
			setOpen(false);
			window.location.assign(getPathname({ href: pathname, locale }));
		},
		[pathname],
	);

	useEffect(() => {
		const onClick = (e: MouseEvent) => {
			if (!ref.current) return;
			if (!ref.current.contains(e.target as Node)) setOpen(false);
		};

		window.addEventListener("click", onClick);
		return () => window.removeEventListener("click", onClick);
	}, []);

	const languages = t1.raw("language") as Record<string, string>;
	const isArabic = currentLocale === "ar";

	return (
		<div ref={ref} className="relative inline-block text-left">
			<button
				type="button"
				aria-label="Change language"
				aria-expanded={open}
				aria-haspopup="menu"
				onClick={() => setOpen((v) => !v)}
				className="flex items-center gap-2 min-h-9 h-full px-2.5 py-1 rounded-full cursor-pointer my-transition hover:bg-primary-light">
				<span className="flex items-center gap-2">
					{flagFor(currentLocale)}

					<span className="hidden sm:inline text-caption font-bold text-text-secondary">
						{languages[currentLocale]}
					</span>
				</span>

				<ChevronDown
					className="hidden sm:block text-button text-text-secondary"
					size={16}
				/>
			</button>

			{open && (
				<ul
					className={`absolute ${isArabic ? "left-0" : "right-0"} mt-6 w-30 divide-y divide-border border border-solid border-border-strong bg-surface-secondary rounded-sm shadow-sm z-50 overflow-hidden my-transition`}
					role="menu">
					{routing.locales.map((loc) => (
						<li key={loc} role="none">
							<button
								type="button"
								role="menuitem"
								aria-label={languages[loc]}
								onClick={() => changeLocale(loc)}
								className="w-full text-start flex items-center gap-2 px-3 py-2 hover:bg-surface cursor-pointer my-transition">
								{flagFor(loc)}

								<span className="text-caption font-medium text-text-secondary">
									{languages[loc]}
								</span>
							</button>
						</li>
					))}
				</ul>
			)}
		</div>
	);
};

export default SwitchLanguage;
