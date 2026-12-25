import { createContext, useContext } from 'react';

/** What the mounted Gutenberg editor tells the studio around it. */
export type Canvas = {
	postType: string;
	postId: string;
	/** Null until the page's own layout is known. */
	body: HTMLElement | null;
	layout: boolean;
	/** Only the text of the page can change. */
	locked: boolean;
	/** A page of slides, which Gutenberg's own tools show one by one. */
	deck: boolean;
};

export type StudioHost = {
	/** Whether the studio's controls replace Gutenberg's. */
	on: boolean;
	/** Whether this document has a studio to go back to. */
	available: boolean;
	body: HTMLElement | null;
	/** The addresses of the site's pages. */
	links: string[];
	report: ( canvas: Canvas ) => void;
	showStudio: () => void;
	/** Names the part of a component that was chosen on the page. */
	setField: ( label: string | null ) => void;
	/** Whether the selected component itself was chosen, and not the part of it that was clicked. */
	whole: boolean;
	setWhole: ( whole: boolean ) => void;
};

const none: StudioHost = { on: false, available: false, body: null, links: [], report: () => {}, showStudio: () => {}, setField: () => {}, whole: false, setWhole: () => {} };
export const StudioContext = createContext< StudioHost >( none );
export const useStudio = () => useContext( StudioContext );
