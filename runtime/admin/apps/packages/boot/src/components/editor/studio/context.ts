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

/** The part of a component that was chosen, and what the section around it is called. */
export type Chosen = { label: string; section?: string };
/** What the settings show instead of the part that was clicked: its section, or all of the component. */
export type Whole = 'section' | 'all' | null;

export type StudioHost = {
	/** Whether the studio's controls replace Gutenberg's. */
	on: boolean;
	/** Whether this document has a studio to go back to. */
	available: boolean;
	body: HTMLElement | null;
	/** Show the selected component’s fields in the main workspace. */
	data: boolean;
	/** The addresses of the site's pages. */
	links: string[];
	report: ( canvas: Canvas ) => void;
	showStudio: () => void;
	/** Names the part of a component that was chosen on the page. */
	setField: ( field: Chosen | null ) => void;
	whole: Whole;
	setWhole: ( whole: Whole ) => void;
	/** Where the notes panel has room for Gutenberg's list, while it is open. */
	notesRoom: HTMLElement | null;
};

const none: StudioHost = { on: false, available: false, body: null, data: false, links: [], report: () => {}, showStudio: () => {}, setField: () => {}, whole: null, setWhole: () => {}, notesRoom: null };
export const StudioContext = createContext< StudioHost >( none );
export const useStudio = () => useContext( StudioContext );
