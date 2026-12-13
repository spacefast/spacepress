export type Id<Kind extends string = string> = number & {
	readonly __sp_kind?: Kind;
};
export type Role = "guest" | "subscriber" | "author" | "editor" | "admin";
export interface User {
	id: number;
	name: string;
	role: Role;
}
export interface Media {
	id: number;
	url: string;
	mime: string;
	size: number;
	width: number | null;
	height: number | null;
	alt: string | null;
	filename: string;
	createdAt: string;
	sizes: Record<string, {
		url: string;
		width: number;
		height: number;
	}>;
	focal: {
		x: number;
		y: number;
	} | null;
	author: number | null;
	caption: string;
}
export interface PrivateFile {
	id: number;
	bucket: string;
	filename: string;
	mime: string;
	size: number;
	sha256?: string | null;
	ownerId: number | null;
	createdAt: string;
	url: string;
}
export interface RevisionSummary {
	id: number;
	version: number;
	op: "create" | "update" | "delete" | "restore" | "purge";
	at: string;
	user: {
		id: number;
		name: string;
	} | null;
	schemaMigration: string | null;
	changed: string[] | null;
}
export interface RevisionDiff<T = Record<string, unknown>> {
	from: number;
	to: number;
	changes: {
		field: keyof T & string;
		from: unknown;
		to: unknown;
	}[];
}
export type Status = "draft" | "published" | "scheduled";
export type Locale = never;
export interface Author {
	id: Id<"authors">;
	name: string;
	slug: string;
	role: string;
	team: string;
	bio: string | null;
	verified: boolean;
	status: "draft" | "published" | "scheduled";
	publishedAt: string | null;
	author: number | null;
	createdAt: string;
	updatedAt: string;
	deletedAt: string | null;
	deletedBy: number | null;
}
export interface AuthorInsert {
	name: string;
	slug?: string;
	role?: string;
	team?: string;
	bio?: string | null;
	verified?: boolean;
	status?: "draft" | "published" | "scheduled";
	publishedAt?: string | null;
}
export interface AuthorPatch {
	name?: string;
	slug?: string;
	role?: string;
	team?: string;
	bio?: string | null;
	verified?: boolean;
	status?: "draft" | "published" | "scheduled";
	publishedAt?: string | null;
}
export interface AuthorWith {
	articles?: true | {
		where?: ArticleFilter;
		orderBy?: ArticleOrder;
		limit?: number;
		offset?: number;
		with?: ArticleWith;
	};
}
export interface AuthorFilter {
	id?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	name?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	slug?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	role?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	team?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	bio?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	verified?: boolean | null | {
		eq?: boolean | null;
		ne?: boolean | null;
		gt?: boolean;
		gte?: boolean;
		lt?: boolean;
		lte?: boolean;
		in?: boolean[];
		notIn?: boolean[];
		isNull?: true;
		isNotNull?: true;
	};
	status?: "draft" | "published" | "scheduled" | null | {
		eq?: "draft" | "published" | "scheduled" | null;
		ne?: "draft" | "published" | "scheduled" | null;
		gt?: "draft" | "published" | "scheduled";
		gte?: "draft" | "published" | "scheduled";
		lt?: "draft" | "published" | "scheduled";
		lte?: "draft" | "published" | "scheduled";
		in?: ("draft" | "published" | "scheduled")[];
		notIn?: ("draft" | "published" | "scheduled")[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	publishedAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	author?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	createdAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	updatedAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	deletedAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	deletedBy?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	articles?: true | ArticleFilter;
	AND?: AuthorFilter[];
	OR?: AuthorFilter[];
	NOT?: AuthorFilter;
}
export type AuthorOrder = Partial<Record<"id" | "name" | "slug" | "role" | "team" | "bio" | "verified" | "status" | "publishedAt" | "author" | "createdAt" | "updatedAt" | "deletedAt" | "deletedBy", "asc" | "desc">> | string;
export interface Topic {
	id: Id<"topics">;
	name: string;
	slug: string;
	description: string | null;
	accent: string;
	sortOrder: number;
	status: "draft" | "published" | "scheduled";
	publishedAt: string | null;
	author: number | null;
	createdAt: string;
	updatedAt: string;
	deletedAt: string | null;
	deletedBy: number | null;
}
export interface TopicInsert {
	name: string;
	slug?: string;
	description?: string | null;
	accent?: string;
	sortOrder?: number;
	status?: "draft" | "published" | "scheduled";
	publishedAt?: string | null;
}
export interface TopicPatch {
	name?: string;
	slug?: string;
	description?: string | null;
	accent?: string;
	sortOrder?: number;
	status?: "draft" | "published" | "scheduled";
	publishedAt?: string | null;
}
export interface TopicWith {
	articles?: true | {
		where?: ArticleFilter;
		orderBy?: ArticleOrder;
		limit?: number;
		offset?: number;
		with?: ArticleWith;
	};
	products?: true | {
		where?: ProductFilter;
		orderBy?: ProductOrder;
		limit?: number;
		offset?: number;
		with?: ProductWith;
	};
}
export interface TopicFilter {
	id?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	name?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	slug?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	description?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	accent?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	sortOrder?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	status?: "draft" | "published" | "scheduled" | null | {
		eq?: "draft" | "published" | "scheduled" | null;
		ne?: "draft" | "published" | "scheduled" | null;
		gt?: "draft" | "published" | "scheduled";
		gte?: "draft" | "published" | "scheduled";
		lt?: "draft" | "published" | "scheduled";
		lte?: "draft" | "published" | "scheduled";
		in?: ("draft" | "published" | "scheduled")[];
		notIn?: ("draft" | "published" | "scheduled")[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	publishedAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	author?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	createdAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	updatedAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	deletedAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	deletedBy?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	articles?: true | ArticleFilter;
	products?: true | ProductFilter;
	AND?: TopicFilter[];
	OR?: TopicFilter[];
	NOT?: TopicFilter;
}
export type TopicOrder = Partial<Record<"id" | "name" | "slug" | "description" | "accent" | "sortOrder" | "status" | "publishedAt" | "author" | "createdAt" | "updatedAt" | "deletedAt" | "deletedBy", "asc" | "desc">> | string;
export interface Article {
	id: Id<"articles">;
	title: string;
	slug: string;
	summary: string | null;
	body: string | null;
	author: Id<"authors"> | null;
	topic: Id<"topics"> | null;
	readingMinutes: number;
	featured: boolean;
	internalNotes?: string | null;
	updatedAt: string;
	status: "draft" | "published" | "scheduled";
	publishedAt: string | null;
	createdAt: string;
	deletedAt: string | null;
	deletedBy: number | null;
}
export interface ArticleInsert {
	title: string;
	slug?: string;
	summary?: string | null;
	body?: string | null;
	author?: Id<"authors"> | null;
	topic?: Id<"topics"> | null;
	readingMinutes?: number;
	featured?: boolean;
	internalNotes?: string | null;
	updatedAt?: string;
	status?: "draft" | "published" | "scheduled";
	publishedAt?: string | null;
}
export interface ArticlePatch {
	title?: string;
	slug?: string;
	summary?: string | null;
	body?: string | null;
	author?: number | null;
	topic?: number | null;
	readingMinutes?: number;
	featured?: boolean;
	internalNotes?: string | null;
	updatedAt?: string;
	status?: "draft" | "published" | "scheduled";
	publishedAt?: string | null;
}
export interface ArticleWith {
	author?: true | {
		where?: AuthorFilter;
		orderBy?: AuthorOrder;
		limit?: number;
		offset?: number;
		with?: AuthorWith;
	};
	topic?: true | {
		where?: TopicFilter;
		orderBy?: TopicOrder;
		limit?: number;
		offset?: number;
		with?: TopicWith;
	};
}
export interface ArticleFilter {
	id?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	title?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	slug?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	summary?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	body?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	author?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	} | AuthorFilter;
	topic?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	} | TopicFilter;
	readingMinutes?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	featured?: boolean | null | {
		eq?: boolean | null;
		ne?: boolean | null;
		gt?: boolean;
		gte?: boolean;
		lt?: boolean;
		lte?: boolean;
		in?: boolean[];
		notIn?: boolean[];
		isNull?: true;
		isNotNull?: true;
	};
	internalNotes?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	updatedAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	status?: "draft" | "published" | "scheduled" | null | {
		eq?: "draft" | "published" | "scheduled" | null;
		ne?: "draft" | "published" | "scheduled" | null;
		gt?: "draft" | "published" | "scheduled";
		gte?: "draft" | "published" | "scheduled";
		lt?: "draft" | "published" | "scheduled";
		lte?: "draft" | "published" | "scheduled";
		in?: ("draft" | "published" | "scheduled")[];
		notIn?: ("draft" | "published" | "scheduled")[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	publishedAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	createdAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	deletedAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	deletedBy?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	AND?: ArticleFilter[];
	OR?: ArticleFilter[];
	NOT?: ArticleFilter;
}
export type ArticleOrder = Partial<Record<"id" | "title" | "slug" | "summary" | "body" | "author" | "topic" | "readingMinutes" | "featured" | "internalNotes" | "updatedAt" | "status" | "publishedAt" | "createdAt" | "deletedAt" | "deletedBy", "asc" | "desc">> | string;
export interface Doc {
	id: Id<"docs">;
	title: string;
	slug: string;
	section: "getting-started" | "compiler" | "runtime" | "caching" | "nginx" | "security";
	summary: string | null;
	body: string | null;
	sortOrder: number;
	apiVersion: string;
	status: "draft" | "published" | "scheduled";
	publishedAt: string | null;
	author: number | null;
	createdAt: string;
	updatedAt: string;
	deletedAt: string | null;
	deletedBy: number | null;
}
export interface DocInsert {
	title: string;
	slug?: string;
	section?: "getting-started" | "compiler" | "runtime" | "caching" | "nginx" | "security";
	summary?: string | null;
	body?: string | null;
	sortOrder?: number;
	apiVersion?: string;
	status?: "draft" | "published" | "scheduled";
	publishedAt?: string | null;
}
export interface DocPatch {
	title?: string;
	slug?: string;
	section?: "getting-started" | "compiler" | "runtime" | "caching" | "nginx" | "security";
	summary?: string | null;
	body?: string | null;
	sortOrder?: number;
	apiVersion?: string;
	status?: "draft" | "published" | "scheduled";
	publishedAt?: string | null;
}
export interface DocWith {}
export interface DocFilter {
	id?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	title?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	slug?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	section?: "getting-started" | "compiler" | "runtime" | "caching" | "nginx" | "security" | null | {
		eq?: "getting-started" | "compiler" | "runtime" | "caching" | "nginx" | "security" | null;
		ne?: "getting-started" | "compiler" | "runtime" | "caching" | "nginx" | "security" | null;
		gt?: "getting-started" | "compiler" | "runtime" | "caching" | "nginx" | "security";
		gte?: "getting-started" | "compiler" | "runtime" | "caching" | "nginx" | "security";
		lt?: "getting-started" | "compiler" | "runtime" | "caching" | "nginx" | "security";
		lte?: "getting-started" | "compiler" | "runtime" | "caching" | "nginx" | "security";
		in?: ("getting-started" | "compiler" | "runtime" | "caching" | "nginx" | "security")[];
		notIn?: ("getting-started" | "compiler" | "runtime" | "caching" | "nginx" | "security")[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	summary?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	body?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	sortOrder?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	apiVersion?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	status?: "draft" | "published" | "scheduled" | null | {
		eq?: "draft" | "published" | "scheduled" | null;
		ne?: "draft" | "published" | "scheduled" | null;
		gt?: "draft" | "published" | "scheduled";
		gte?: "draft" | "published" | "scheduled";
		lt?: "draft" | "published" | "scheduled";
		lte?: "draft" | "published" | "scheduled";
		in?: ("draft" | "published" | "scheduled")[];
		notIn?: ("draft" | "published" | "scheduled")[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	publishedAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	author?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	createdAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	updatedAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	deletedAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	deletedBy?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	AND?: DocFilter[];
	OR?: DocFilter[];
	NOT?: DocFilter;
}
export type DocOrder = Partial<Record<"id" | "title" | "slug" | "section" | "summary" | "body" | "sortOrder" | "apiVersion" | "status" | "publishedAt" | "author" | "createdAt" | "updatedAt" | "deletedAt" | "deletedBy", "asc" | "desc">> | string;
export interface Changelog {
	id: Id<"changelogs">;
	version: string;
	title: string;
	slug: string;
	summary: string | null;
	body: string | null;
	releaseDate: string;
	breaking: boolean;
	status: "draft" | "published" | "scheduled";
	publishedAt: string | null;
	author: number | null;
	createdAt: string;
	updatedAt: string;
	deletedAt: string | null;
	deletedBy: number | null;
}
export interface ChangelogInsert {
	version: string;
	title: string;
	slug?: string;
	summary?: string | null;
	body?: string | null;
	releaseDate?: string;
	breaking?: boolean;
	status?: "draft" | "published" | "scheduled";
	publishedAt?: string | null;
}
export interface ChangelogPatch {
	version?: string;
	title?: string;
	slug?: string;
	summary?: string | null;
	body?: string | null;
	releaseDate?: string;
	breaking?: boolean;
	status?: "draft" | "published" | "scheduled";
	publishedAt?: string | null;
}
export interface ChangelogWith {}
export interface ChangelogFilter {
	id?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	version?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	title?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	slug?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	summary?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	body?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	releaseDate?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	breaking?: boolean | null | {
		eq?: boolean | null;
		ne?: boolean | null;
		gt?: boolean;
		gte?: boolean;
		lt?: boolean;
		lte?: boolean;
		in?: boolean[];
		notIn?: boolean[];
		isNull?: true;
		isNotNull?: true;
	};
	status?: "draft" | "published" | "scheduled" | null | {
		eq?: "draft" | "published" | "scheduled" | null;
		ne?: "draft" | "published" | "scheduled" | null;
		gt?: "draft" | "published" | "scheduled";
		gte?: "draft" | "published" | "scheduled";
		lt?: "draft" | "published" | "scheduled";
		lte?: "draft" | "published" | "scheduled";
		in?: ("draft" | "published" | "scheduled")[];
		notIn?: ("draft" | "published" | "scheduled")[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	publishedAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	author?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	createdAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	updatedAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	deletedAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	deletedBy?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	AND?: ChangelogFilter[];
	OR?: ChangelogFilter[];
	NOT?: ChangelogFilter;
}
export type ChangelogOrder = Partial<Record<"id" | "version" | "title" | "slug" | "summary" | "body" | "releaseDate" | "breaking" | "status" | "publishedAt" | "author" | "createdAt" | "updatedAt" | "deletedAt" | "deletedBy", "asc" | "desc">> | string;
export interface Vendor {
	id: Id<"vendors">;
	name: string;
	slug: string;
	tier: "verified" | "premier" | "community";
	website: string | null;
	bio: string | null;
	status: "draft" | "published" | "scheduled";
	publishedAt: string | null;
	author: number | null;
	createdAt: string;
	updatedAt: string;
	deletedAt: string | null;
	deletedBy: number | null;
}
export interface VendorInsert {
	name: string;
	slug?: string;
	tier?: "verified" | "premier" | "community";
	website?: string | null;
	bio?: string | null;
	status?: "draft" | "published" | "scheduled";
	publishedAt?: string | null;
}
export interface VendorPatch {
	name?: string;
	slug?: string;
	tier?: "verified" | "premier" | "community";
	website?: string | null;
	bio?: string | null;
	status?: "draft" | "published" | "scheduled";
	publishedAt?: string | null;
}
export interface VendorWith {
	products?: true | {
		where?: ProductFilter;
		orderBy?: ProductOrder;
		limit?: number;
		offset?: number;
		with?: ProductWith;
	};
}
export interface VendorFilter {
	id?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	name?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	slug?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	tier?: "verified" | "premier" | "community" | null | {
		eq?: "verified" | "premier" | "community" | null;
		ne?: "verified" | "premier" | "community" | null;
		gt?: "verified" | "premier" | "community";
		gte?: "verified" | "premier" | "community";
		lt?: "verified" | "premier" | "community";
		lte?: "verified" | "premier" | "community";
		in?: ("verified" | "premier" | "community")[];
		notIn?: ("verified" | "premier" | "community")[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	website?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	bio?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	status?: "draft" | "published" | "scheduled" | null | {
		eq?: "draft" | "published" | "scheduled" | null;
		ne?: "draft" | "published" | "scheduled" | null;
		gt?: "draft" | "published" | "scheduled";
		gte?: "draft" | "published" | "scheduled";
		lt?: "draft" | "published" | "scheduled";
		lte?: "draft" | "published" | "scheduled";
		in?: ("draft" | "published" | "scheduled")[];
		notIn?: ("draft" | "published" | "scheduled")[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	publishedAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	author?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	createdAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	updatedAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	deletedAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	deletedBy?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	products?: true | ProductFilter;
	AND?: VendorFilter[];
	OR?: VendorFilter[];
	NOT?: VendorFilter;
}
export type VendorOrder = Partial<Record<"id" | "name" | "slug" | "tier" | "website" | "bio" | "status" | "publishedAt" | "author" | "createdAt" | "updatedAt" | "deletedAt" | "deletedBy", "asc" | "desc">> | string;
export interface Product {
	id: Id<"products">;
	name: string;
	slug: string;
	tagline: string | null;
	body: string | null;
	vendor: Id<"vendors"> | null;
	topic: Id<"topics"> | null;
	priceCents: number;
	downloads: number;
	ratingTenths: number;
	featured: boolean;
	status: "draft" | "published" | "scheduled";
	publishedAt: string | null;
	author: number | null;
	createdAt: string;
	updatedAt: string;
	deletedAt: string | null;
	deletedBy: number | null;
}
export interface ProductInsert {
	name: string;
	slug?: string;
	tagline?: string | null;
	body?: string | null;
	vendor?: Id<"vendors"> | null;
	topic?: Id<"topics"> | null;
	priceCents?: number;
	downloads?: number;
	ratingTenths?: number;
	featured?: boolean;
	status?: "draft" | "published" | "scheduled";
	publishedAt?: string | null;
}
export interface ProductPatch {
	name?: string;
	slug?: string;
	tagline?: string | null;
	body?: string | null;
	vendor?: number | null;
	topic?: number | null;
	priceCents?: number;
	downloads?: number;
	ratingTenths?: number;
	featured?: boolean;
	status?: "draft" | "published" | "scheduled";
	publishedAt?: string | null;
}
export interface ProductWith {
	vendor?: true | {
		where?: VendorFilter;
		orderBy?: VendorOrder;
		limit?: number;
		offset?: number;
		with?: VendorWith;
	};
	topic?: true | {
		where?: TopicFilter;
		orderBy?: TopicOrder;
		limit?: number;
		offset?: number;
		with?: TopicWith;
	};
}
export interface ProductFilter {
	id?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	name?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	slug?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	tagline?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	body?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	vendor?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	} | VendorFilter;
	topic?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	} | TopicFilter;
	priceCents?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	downloads?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	ratingTenths?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	featured?: boolean | null | {
		eq?: boolean | null;
		ne?: boolean | null;
		gt?: boolean;
		gte?: boolean;
		lt?: boolean;
		lte?: boolean;
		in?: boolean[];
		notIn?: boolean[];
		isNull?: true;
		isNotNull?: true;
	};
	status?: "draft" | "published" | "scheduled" | null | {
		eq?: "draft" | "published" | "scheduled" | null;
		ne?: "draft" | "published" | "scheduled" | null;
		gt?: "draft" | "published" | "scheduled";
		gte?: "draft" | "published" | "scheduled";
		lt?: "draft" | "published" | "scheduled";
		lte?: "draft" | "published" | "scheduled";
		in?: ("draft" | "published" | "scheduled")[];
		notIn?: ("draft" | "published" | "scheduled")[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	publishedAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	author?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	createdAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	updatedAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	deletedAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	deletedBy?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	AND?: ProductFilter[];
	OR?: ProductFilter[];
	NOT?: ProductFilter;
}
export type ProductOrder = Partial<Record<"id" | "name" | "slug" | "tagline" | "body" | "vendor" | "topic" | "priceCents" | "downloads" | "ratingTenths" | "featured" | "status" | "publishedAt" | "author" | "createdAt" | "updatedAt" | "deletedAt" | "deletedBy", "asc" | "desc">> | string;
export interface CaseStudy {
	id: Id<"caseStudies">;
	company: string;
	slug: string;
	industry: string;
	headlineMetric: string;
	summary: string | null;
	body: string | null;
	featured: boolean;
	status: "draft" | "published" | "scheduled";
	publishedAt: string | null;
	author: number | null;
	createdAt: string;
	updatedAt: string;
	deletedAt: string | null;
	deletedBy: number | null;
}
export interface CaseStudyInsert {
	company: string;
	slug?: string;
	industry?: string;
	headlineMetric?: string;
	summary?: string | null;
	body?: string | null;
	featured?: boolean;
	status?: "draft" | "published" | "scheduled";
	publishedAt?: string | null;
}
export interface CaseStudyPatch {
	company?: string;
	slug?: string;
	industry?: string;
	headlineMetric?: string;
	summary?: string | null;
	body?: string | null;
	featured?: boolean;
	status?: "draft" | "published" | "scheduled";
	publishedAt?: string | null;
}
export interface CaseStudyWith {}
export interface CaseStudyFilter {
	id?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	company?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	slug?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	industry?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	headlineMetric?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	summary?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	body?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	featured?: boolean | null | {
		eq?: boolean | null;
		ne?: boolean | null;
		gt?: boolean;
		gte?: boolean;
		lt?: boolean;
		lte?: boolean;
		in?: boolean[];
		notIn?: boolean[];
		isNull?: true;
		isNotNull?: true;
	};
	status?: "draft" | "published" | "scheduled" | null | {
		eq?: "draft" | "published" | "scheduled" | null;
		ne?: "draft" | "published" | "scheduled" | null;
		gt?: "draft" | "published" | "scheduled";
		gte?: "draft" | "published" | "scheduled";
		lt?: "draft" | "published" | "scheduled";
		lte?: "draft" | "published" | "scheduled";
		in?: ("draft" | "published" | "scheduled")[];
		notIn?: ("draft" | "published" | "scheduled")[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	publishedAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	author?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	createdAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	updatedAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	deletedAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	deletedBy?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	AND?: CaseStudyFilter[];
	OR?: CaseStudyFilter[];
	NOT?: CaseStudyFilter;
}
export type CaseStudyOrder = Partial<Record<"id" | "company" | "slug" | "industry" | "headlineMetric" | "summary" | "body" | "featured" | "status" | "publishedAt" | "author" | "createdAt" | "updatedAt" | "deletedAt" | "deletedBy", "asc" | "desc">> | string;
export interface Event {
	id: Id<"events">;
	title: string;
	slug: string;
	location: string;
	startsOn: string;
	capacity: number;
	summary: string | null;
	body: string | null;
	status: "draft" | "published" | "scheduled";
	publishedAt: string | null;
	author: number | null;
	createdAt: string;
	updatedAt: string;
	deletedAt: string | null;
	deletedBy: number | null;
}
export interface EventInsert {
	title: string;
	slug?: string;
	location?: string;
	startsOn?: string;
	capacity?: number;
	summary?: string | null;
	body?: string | null;
	status?: "draft" | "published" | "scheduled";
	publishedAt?: string | null;
}
export interface EventPatch {
	title?: string;
	slug?: string;
	location?: string;
	startsOn?: string;
	capacity?: number;
	summary?: string | null;
	body?: string | null;
	status?: "draft" | "published" | "scheduled";
	publishedAt?: string | null;
}
export interface EventWith {}
export interface EventFilter {
	id?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	title?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	slug?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	location?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	startsOn?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	capacity?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	summary?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	body?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	status?: "draft" | "published" | "scheduled" | null | {
		eq?: "draft" | "published" | "scheduled" | null;
		ne?: "draft" | "published" | "scheduled" | null;
		gt?: "draft" | "published" | "scheduled";
		gte?: "draft" | "published" | "scheduled";
		lt?: "draft" | "published" | "scheduled";
		lte?: "draft" | "published" | "scheduled";
		in?: ("draft" | "published" | "scheduled")[];
		notIn?: ("draft" | "published" | "scheduled")[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	publishedAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	author?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	createdAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	updatedAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	deletedAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	deletedBy?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	AND?: EventFilter[];
	OR?: EventFilter[];
	NOT?: EventFilter;
}
export type EventOrder = Partial<Record<"id" | "title" | "slug" | "location" | "startsOn" | "capacity" | "summary" | "body" | "status" | "publishedAt" | "author" | "createdAt" | "updatedAt" | "deletedAt" | "deletedBy", "asc" | "desc">> | string;
export interface Guide {
	id: Id<"guides">;
	title: string;
	slug: string;
	difficulty: "beginner" | "intermediate" | "advanced";
	durationMinutes: number;
	summary: string | null;
	body: string | null;
	status: "draft" | "published" | "scheduled";
	publishedAt: string | null;
	author: number | null;
	createdAt: string;
	updatedAt: string;
	deletedAt: string | null;
	deletedBy: number | null;
}
export interface GuideInsert {
	title: string;
	slug?: string;
	difficulty?: "beginner" | "intermediate" | "advanced";
	durationMinutes?: number;
	summary?: string | null;
	body?: string | null;
	status?: "draft" | "published" | "scheduled";
	publishedAt?: string | null;
}
export interface GuidePatch {
	title?: string;
	slug?: string;
	difficulty?: "beginner" | "intermediate" | "advanced";
	durationMinutes?: number;
	summary?: string | null;
	body?: string | null;
	status?: "draft" | "published" | "scheduled";
	publishedAt?: string | null;
}
export interface GuideWith {}
export interface GuideFilter {
	id?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	title?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	slug?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	difficulty?: "beginner" | "intermediate" | "advanced" | null | {
		eq?: "beginner" | "intermediate" | "advanced" | null;
		ne?: "beginner" | "intermediate" | "advanced" | null;
		gt?: "beginner" | "intermediate" | "advanced";
		gte?: "beginner" | "intermediate" | "advanced";
		lt?: "beginner" | "intermediate" | "advanced";
		lte?: "beginner" | "intermediate" | "advanced";
		in?: ("beginner" | "intermediate" | "advanced")[];
		notIn?: ("beginner" | "intermediate" | "advanced")[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	durationMinutes?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	summary?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	body?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	status?: "draft" | "published" | "scheduled" | null | {
		eq?: "draft" | "published" | "scheduled" | null;
		ne?: "draft" | "published" | "scheduled" | null;
		gt?: "draft" | "published" | "scheduled";
		gte?: "draft" | "published" | "scheduled";
		lt?: "draft" | "published" | "scheduled";
		lte?: "draft" | "published" | "scheduled";
		in?: ("draft" | "published" | "scheduled")[];
		notIn?: ("draft" | "published" | "scheduled")[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	publishedAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	author?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	createdAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	updatedAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	deletedAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	deletedBy?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	AND?: GuideFilter[];
	OR?: GuideFilter[];
	NOT?: GuideFilter;
}
export type GuideOrder = Partial<Record<"id" | "title" | "slug" | "difficulty" | "durationMinutes" | "summary" | "body" | "status" | "publishedAt" | "author" | "createdAt" | "updatedAt" | "deletedAt" | "deletedBy", "asc" | "desc">> | string;
export interface Announcement {
	id: Id<"announcements">;
	title: string;
	severity: "info" | "maintenance" | "resolved";
	active: boolean;
	linkUrl: string | null;
	sortOrder: number;
	author: number | null;
	createdAt: string;
	updatedAt: string;
	deletedAt: string | null;
	deletedBy: number | null;
}
export interface AnnouncementInsert {
	title: string;
	severity?: "info" | "maintenance" | "resolved";
	active?: boolean;
	linkUrl?: string | null;
	sortOrder?: number;
}
export interface AnnouncementPatch {
	title?: string;
	severity?: "info" | "maintenance" | "resolved";
	active?: boolean;
	linkUrl?: string | null;
	sortOrder?: number;
}
export interface AnnouncementWith {}
export interface AnnouncementFilter {
	id?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	title?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	severity?: "info" | "maintenance" | "resolved" | null | {
		eq?: "info" | "maintenance" | "resolved" | null;
		ne?: "info" | "maintenance" | "resolved" | null;
		gt?: "info" | "maintenance" | "resolved";
		gte?: "info" | "maintenance" | "resolved";
		lt?: "info" | "maintenance" | "resolved";
		lte?: "info" | "maintenance" | "resolved";
		in?: ("info" | "maintenance" | "resolved")[];
		notIn?: ("info" | "maintenance" | "resolved")[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	active?: boolean | null | {
		eq?: boolean | null;
		ne?: boolean | null;
		gt?: boolean;
		gte?: boolean;
		lt?: boolean;
		lte?: boolean;
		in?: boolean[];
		notIn?: boolean[];
		isNull?: true;
		isNotNull?: true;
	};
	linkUrl?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	sortOrder?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	author?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	createdAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	updatedAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	deletedAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	deletedBy?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	AND?: AnnouncementFilter[];
	OR?: AnnouncementFilter[];
	NOT?: AnnouncementFilter;
}
export type AnnouncementOrder = Partial<Record<"id" | "title" | "severity" | "active" | "linkUrl" | "sortOrder" | "author" | "createdAt" | "updatedAt" | "deletedAt" | "deletedBy", "asc" | "desc">> | string;
export interface Metric {
	id: Id<"metrics">;
	metricKey: string;
	label: string;
	valueText: string;
	delta: string;
	groupName: string;
	sortOrder: number;
	author: number | null;
	createdAt: string;
	updatedAt: string;
	deletedAt: string | null;
	deletedBy: number | null;
}
export interface MetricInsert {
	metricKey: string;
	label: string;
	valueText: string;
	delta?: string;
	groupName?: string;
	sortOrder?: number;
}
export interface MetricPatch {
	metricKey?: string;
	label?: string;
	valueText?: string;
	delta?: string;
	groupName?: string;
	sortOrder?: number;
}
export interface MetricWith {}
export interface MetricFilter {
	id?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	metricKey?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	label?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	valueText?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	delta?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	groupName?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	sortOrder?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	author?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	createdAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	updatedAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	deletedAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	deletedBy?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	AND?: MetricFilter[];
	OR?: MetricFilter[];
	NOT?: MetricFilter;
}
export type MetricOrder = Partial<Record<"id" | "metricKey" | "label" | "valueText" | "delta" | "groupName" | "sortOrder" | "author" | "createdAt" | "updatedAt" | "deletedAt" | "deletedBy", "asc" | "desc">> | string;
export interface Ticket {
	id: Id<"tickets">;
	subject: string;
	status: "open" | "pending" | "resolved";
	priority: "low" | "normal" | "high" | "urgent";
	ownerId: number;
	notes: string | null;
	author: number | null;
	createdAt: string;
	updatedAt: string;
	deletedAt: string | null;
	deletedBy: number | null;
}
export interface TicketInsert {
	subject: string;
	status?: "open" | "pending" | "resolved";
	priority?: "low" | "normal" | "high" | "urgent";
	ownerId: number;
	notes?: string | null;
}
export interface TicketPatch {
	subject?: string;
	status?: "open" | "pending" | "resolved";
	priority?: "low" | "normal" | "high" | "urgent";
	ownerId?: number;
	notes?: string | null;
}
export interface TicketWith {}
export interface TicketFilter {
	id?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	subject?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	status?: "open" | "pending" | "resolved" | null | {
		eq?: "open" | "pending" | "resolved" | null;
		ne?: "open" | "pending" | "resolved" | null;
		gt?: "open" | "pending" | "resolved";
		gte?: "open" | "pending" | "resolved";
		lt?: "open" | "pending" | "resolved";
		lte?: "open" | "pending" | "resolved";
		in?: ("open" | "pending" | "resolved")[];
		notIn?: ("open" | "pending" | "resolved")[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	priority?: "low" | "normal" | "high" | "urgent" | null | {
		eq?: "low" | "normal" | "high" | "urgent" | null;
		ne?: "low" | "normal" | "high" | "urgent" | null;
		gt?: "low" | "normal" | "high" | "urgent";
		gte?: "low" | "normal" | "high" | "urgent";
		lt?: "low" | "normal" | "high" | "urgent";
		lte?: "low" | "normal" | "high" | "urgent";
		in?: ("low" | "normal" | "high" | "urgent")[];
		notIn?: ("low" | "normal" | "high" | "urgent")[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	ownerId?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	notes?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	author?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	createdAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	updatedAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	deletedAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	deletedBy?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	AND?: TicketFilter[];
	OR?: TicketFilter[];
	NOT?: TicketFilter;
}
export type TicketOrder = Partial<Record<"id" | "subject" | "status" | "priority" | "ownerId" | "notes" | "author" | "createdAt" | "updatedAt" | "deletedAt" | "deletedBy", "asc" | "desc">> | string;
export interface Subscriber {
	id: Id<"subscribers">;
	email: string;
	planInterest: "starter" | "pro" | "enterprise";
	author: number | null;
	createdAt: string;
	updatedAt: string;
	deletedAt: string | null;
	deletedBy: number | null;
}
export interface SubscriberInsert {
	email: string;
	planInterest?: "starter" | "pro" | "enterprise";
}
export interface SubscriberPatch {
	email?: string;
	planInterest?: "starter" | "pro" | "enterprise";
}
export interface SubscriberWith {}
export interface SubscriberFilter {
	id?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	email?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	planInterest?: "starter" | "pro" | "enterprise" | null | {
		eq?: "starter" | "pro" | "enterprise" | null;
		ne?: "starter" | "pro" | "enterprise" | null;
		gt?: "starter" | "pro" | "enterprise";
		gte?: "starter" | "pro" | "enterprise";
		lt?: "starter" | "pro" | "enterprise";
		lte?: "starter" | "pro" | "enterprise";
		in?: ("starter" | "pro" | "enterprise")[];
		notIn?: ("starter" | "pro" | "enterprise")[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	author?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	createdAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	updatedAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	deletedAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	deletedBy?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	AND?: SubscriberFilter[];
	OR?: SubscriberFilter[];
	NOT?: SubscriberFilter;
}
export type SubscriberOrder = Partial<Record<"id" | "email" | "planInterest" | "author" | "createdAt" | "updatedAt" | "deletedAt" | "deletedBy", "asc" | "desc">> | string;
export interface Site {
	brandName: string;
	tagline: string;
	supportEmail: string;
	statusBanner: string;
	footerNote: string;
}
export interface SitePatch {
	brandName?: string;
	tagline?: string;
	supportEmail?: string;
	statusBanner?: string;
	footerNote?: string;
}
export interface Navigation {
	ctaLabel: string;
	ctaHref: string;
	announcementText: string;
	showAnnouncement: boolean;
}
export interface NavigationPatch {
	ctaLabel?: string;
	ctaHref?: string;
	announcementText?: string;
	showAnnouncement?: boolean;
}
export interface Pricing {
	starterMonthly: number;
	proMonthly: number;
	enterpriseLabel: string;
	currency: string;
}
export interface PricingPatch {
	starterMonthly?: number;
	proMonthly?: number;
	enterpriseLabel?: string;
	currency?: string;
}
export interface SubscribeInput {
	email: string;
	planInterest: "starter" | "pro" | "enterprise";
}
export type SubscribeOutput = {
	subscribed: boolean;
	already: boolean;
} | {
	subscribed: boolean;
	already: boolean;
};
export interface SubmitTicketInput {
	subject: string;
	priority: "low" | "normal" | "high" | "urgent";
	notes?: string;
}
export type SubmitTicketOutput = {
	id: number;
	status: "open" | "pending" | "resolved";
};
export interface Collections {
	authors: {
		row: Author;
		insert: AuthorInsert;
		patch: AuthorPatch;
		with: AuthorWith;
		filter: AuthorFilter;
		order: AuthorOrder;
	};
	topics: {
		row: Topic;
		insert: TopicInsert;
		patch: TopicPatch;
		with: TopicWith;
		filter: TopicFilter;
		order: TopicOrder;
	};
	articles: {
		row: Article;
		insert: ArticleInsert;
		patch: ArticlePatch;
		with: ArticleWith;
		filter: ArticleFilter;
		order: ArticleOrder;
	};
	docs: {
		row: Doc;
		insert: DocInsert;
		patch: DocPatch;
		with: DocWith;
		filter: DocFilter;
		order: DocOrder;
	};
	changelogs: {
		row: Changelog;
		insert: ChangelogInsert;
		patch: ChangelogPatch;
		with: ChangelogWith;
		filter: ChangelogFilter;
		order: ChangelogOrder;
	};
	vendors: {
		row: Vendor;
		insert: VendorInsert;
		patch: VendorPatch;
		with: VendorWith;
		filter: VendorFilter;
		order: VendorOrder;
	};
	products: {
		row: Product;
		insert: ProductInsert;
		patch: ProductPatch;
		with: ProductWith;
		filter: ProductFilter;
		order: ProductOrder;
	};
	caseStudies: {
		row: CaseStudy;
		insert: CaseStudyInsert;
		patch: CaseStudyPatch;
		with: CaseStudyWith;
		filter: CaseStudyFilter;
		order: CaseStudyOrder;
	};
	events: {
		row: Event;
		insert: EventInsert;
		patch: EventPatch;
		with: EventWith;
		filter: EventFilter;
		order: EventOrder;
	};
	guides: {
		row: Guide;
		insert: GuideInsert;
		patch: GuidePatch;
		with: GuideWith;
		filter: GuideFilter;
		order: GuideOrder;
	};
	announcements: {
		row: Announcement;
		insert: AnnouncementInsert;
		patch: AnnouncementPatch;
		with: AnnouncementWith;
		filter: AnnouncementFilter;
		order: AnnouncementOrder;
	};
	metrics: {
		row: Metric;
		insert: MetricInsert;
		patch: MetricPatch;
		with: MetricWith;
		filter: MetricFilter;
		order: MetricOrder;
	};
	tickets: {
		row: Ticket;
		insert: TicketInsert;
		patch: TicketPatch;
		with: TicketWith;
		filter: TicketFilter;
		order: TicketOrder;
	};
	subscribers: {
		row: Subscriber;
		insert: SubscriberInsert;
		patch: SubscriberPatch;
		with: SubscriberWith;
		filter: SubscriberFilter;
		order: SubscriberOrder;
	};
}
export interface Globals {
	site: {
		row: Site;
		patch: SitePatch;
	};
	navigation: {
		row: Navigation;
		patch: NavigationPatch;
	};
	pricing: {
		row: Pricing;
		patch: PricingPatch;
	};
}
export interface Actions {
	subscribe: {
		input: SubscribeInput;
		output: SubscribeOutput;
	};
	submitTicket: {
		input: SubmitTicketInput;
		output: SubmitTicketOutput;
	};
}
export declare const SCHEMA: {
	readonly name: "enterprise-atlas";
	readonly app: "enterprise-atlas";
	readonly abilities: {
		readonly actions: {
			readonly subscribe: {
				readonly ability: "subscribe";
			};
			readonly submitTicket: {
				readonly ability: "submit-ticket";
			};
		};
		readonly globals: {
			readonly site: "site";
			readonly navigation: "navigation";
			readonly pricing: "pricing";
		};
	};
	readonly collections: {
		readonly authors: {
			readonly path: "authors";
			readonly primaryKey: "id";
			readonly drafts: true;
			readonly revisions: true;
			readonly softDelete: true;
			readonly localized: false;
			readonly relations: {
				readonly articles: {
					readonly kind: "many";
					readonly collection: "articles";
					readonly optional: false;
				};
			};
			readonly media: readonly [];
			readonly mediaList: readonly [];
			readonly files: readonly [];
			readonly ability: "authors";
		};
		readonly topics: {
			readonly path: "topics";
			readonly primaryKey: "id";
			readonly drafts: true;
			readonly revisions: true;
			readonly softDelete: true;
			readonly localized: false;
			readonly relations: {
				readonly articles: {
					readonly kind: "many";
					readonly collection: "articles";
					readonly optional: false;
				};
				readonly products: {
					readonly kind: "many";
					readonly collection: "products";
					readonly optional: false;
				};
			};
			readonly media: readonly [];
			readonly mediaList: readonly [];
			readonly files: readonly [];
			readonly ability: "topics";
		};
		readonly articles: {
			readonly path: "articles";
			readonly primaryKey: "id";
			readonly drafts: true;
			readonly revisions: true;
			readonly softDelete: true;
			readonly localized: false;
			readonly relations: {
				readonly author: {
					readonly kind: "one";
					readonly collection: "authors";
					readonly optional: true;
				};
				readonly topic: {
					readonly kind: "one";
					readonly collection: "topics";
					readonly optional: true;
				};
			};
			readonly media: readonly [];
			readonly mediaList: readonly [];
			readonly files: readonly [];
			readonly ability: "articles";
		};
		readonly docs: {
			readonly path: "docs";
			readonly primaryKey: "id";
			readonly drafts: true;
			readonly revisions: true;
			readonly softDelete: true;
			readonly localized: false;
			readonly relations: {};
			readonly media: readonly [];
			readonly mediaList: readonly [];
			readonly files: readonly [];
			readonly ability: "docs";
		};
		readonly changelogs: {
			readonly path: "changelogs";
			readonly primaryKey: "id";
			readonly drafts: true;
			readonly revisions: true;
			readonly softDelete: true;
			readonly localized: false;
			readonly relations: {};
			readonly media: readonly [];
			readonly mediaList: readonly [];
			readonly files: readonly [];
			readonly ability: "changelogs";
		};
		readonly vendors: {
			readonly path: "vendors";
			readonly primaryKey: "id";
			readonly drafts: true;
			readonly revisions: true;
			readonly softDelete: true;
			readonly localized: false;
			readonly relations: {
				readonly products: {
					readonly kind: "many";
					readonly collection: "products";
					readonly optional: false;
				};
			};
			readonly media: readonly [];
			readonly mediaList: readonly [];
			readonly files: readonly [];
			readonly ability: "vendors";
		};
		readonly products: {
			readonly path: "products";
			readonly primaryKey: "id";
			readonly drafts: true;
			readonly revisions: true;
			readonly softDelete: true;
			readonly localized: false;
			readonly relations: {
				readonly vendor: {
					readonly kind: "one";
					readonly collection: "vendors";
					readonly optional: true;
				};
				readonly topic: {
					readonly kind: "one";
					readonly collection: "topics";
					readonly optional: true;
				};
			};
			readonly media: readonly [];
			readonly mediaList: readonly [];
			readonly files: readonly [];
			readonly ability: "products";
		};
		readonly caseStudies: {
			readonly path: "case_studies";
			readonly primaryKey: "id";
			readonly drafts: true;
			readonly revisions: true;
			readonly softDelete: true;
			readonly localized: false;
			readonly relations: {};
			readonly media: readonly [];
			readonly mediaList: readonly [];
			readonly files: readonly [];
			readonly ability: "case-studies";
		};
		readonly events: {
			readonly path: "events";
			readonly primaryKey: "id";
			readonly drafts: true;
			readonly revisions: true;
			readonly softDelete: true;
			readonly localized: false;
			readonly relations: {};
			readonly media: readonly [];
			readonly mediaList: readonly [];
			readonly files: readonly [];
			readonly ability: "events";
		};
		readonly guides: {
			readonly path: "guides";
			readonly primaryKey: "id";
			readonly drafts: true;
			readonly revisions: true;
			readonly softDelete: true;
			readonly localized: false;
			readonly relations: {};
			readonly media: readonly [];
			readonly mediaList: readonly [];
			readonly files: readonly [];
			readonly ability: "guides";
		};
		readonly announcements: {
			readonly path: "announcements";
			readonly primaryKey: "id";
			readonly drafts: false;
			readonly revisions: true;
			readonly softDelete: true;
			readonly localized: false;
			readonly relations: {};
			readonly media: readonly [];
			readonly mediaList: readonly [];
			readonly files: readonly [];
			readonly ability: "announcements";
		};
		readonly metrics: {
			readonly path: "metrics";
			readonly primaryKey: "id";
			readonly drafts: false;
			readonly revisions: true;
			readonly softDelete: true;
			readonly localized: false;
			readonly relations: {};
			readonly media: readonly [];
			readonly mediaList: readonly [];
			readonly files: readonly [];
			readonly ability: "metrics";
		};
		readonly tickets: {
			readonly path: "tickets";
			readonly primaryKey: "id";
			readonly drafts: false;
			readonly revisions: true;
			readonly softDelete: true;
			readonly localized: false;
			readonly relations: {};
			readonly media: readonly [];
			readonly mediaList: readonly [];
			readonly files: readonly [];
			readonly ability: "tickets";
		};
		readonly subscribers: {
			readonly path: "subscribers";
			readonly primaryKey: "id";
			readonly drafts: false;
			readonly revisions: true;
			readonly softDelete: true;
			readonly localized: false;
			readonly relations: {};
			readonly media: readonly [];
			readonly mediaList: readonly [];
			readonly files: readonly [];
			readonly ability: "subscribers";
		};
	};
	readonly globals: readonly ["site", "navigation", "pricing"];
	readonly actions: readonly ["subscribe", "submitTicket"];
	readonly buckets: readonly [];
};
export type SchemaDescriptor = typeof SCHEMA;
type Descriptor = typeof SCHEMA;
type CollectionDescriptors = Descriptor["collections"];
/** Schema keys of every collection (`client.<key>`). */
export type CollectionKey = keyof Collections & keyof CollectionDescriptors & string;
type Row<K extends CollectionKey> = Collections[K]["row"];
type Rels<K extends CollectionKey> = CollectionDescriptors[K]["relations"];
type IdOf<K extends CollectionKey> = Row<K>[CollectionDescriptors[K]["primaryKey"] & keyof Row<K>];
/** `with` keys that load something (`false`/`undefined` entries load nothing). */
type Requested<W> = { [P in keyof W]-?: W[P] extends false | undefined | null ? never : P }[keyof W];
type NestedWith<V> = V extends {
	with: infer W;
} ? W : {};
type RelationValue<
	R,
	V
> = R extends {
	kind: "one";
	collection: infer T extends CollectionKey;
	optional: infer O;
} ? RowWith<T, NestedWith<V>> | (O extends false ? never : null) | (V extends object ? ("where" extends keyof V ? null : never) | ("offset" extends keyof V ? V["offset"] extends 0 | undefined ? never : null : never) | ("limit" extends keyof V ? 0 extends V["limit"] ? null : never : never) : never) : R extends {
	kind: "many";
	collection: infer T extends CollectionKey;
} ? RowWith<T, NestedWith<V>>[] : never;
type WithValue<
	K extends CollectionKey,
	P,
	V
> = P extends keyof Rels<K> ? RelationValue<Rels<K>[P], V> : P extends CollectionDescriptors[K]["mediaList"][number] ? Media[] | (null extends Row<K>[P & keyof Row<K>] ? null : never) : P extends CollectionDescriptors[K]["media"][number] ? Media | null : P extends CollectionDescriptors[K]["files"][number] ? PrivateFile | number | (null extends Row<K>[P & keyof Row<K>] ? null : never) : never;
/**
* A row of collection `K` loaded with `with: W`: `one` relations become the related row or null,
* `many` relations a list, and requested media columns are replaced in place by media rows.
* Unfiltered required relations retain API 1 types. Guard against null if read rules can hide the row.
* Requested file columns become the file row when the bucket's read rule admits the viewer, else stay the id.
*/
export type RowWith<
	K extends CollectionKey,
	W
> = [Requested<W>] extends [never] ? Row<K> : ([Requested<W> & keyof Row<K>] extends [never] ? Row<K> : Omit<Row<K>, Requested<W> & keyof Row<K>>) & { -readonly [P in Exclude<Requested<W>, OptionalKeys<Row<K>>>]: WithValue<K, P, W[P]> } & { -readonly [P in Extract<Requested<W>, OptionalKeys<Row<K>>>]?: WithValue<K, P, W[P]> };
type OptionalKeys<T> = { [P in keyof T]-?: {} extends Pick<T, P> ? P : never }[keyof T] & PropertyKey;
/** Rejects `with` keys that are neither relations nor media columns (`with: { autor: true }`). */
type ExactWith<
	K extends CollectionKey,
	W
> = W & { [P in Exclude<keyof W, keyof Collections[K]["with"]>]: never };
type StatusQuery<K extends CollectionKey> = CollectionDescriptors[K]["drafts"] extends true ? {
	/** Shorthand for `where: { status }` (ANDed with `where`). */ status?: Status;
} : {};
type LocaleQuery<K extends CollectionKey> = CollectionDescriptors[K]["localized"] extends true ? {
	/** Rows in this locale, falling back to the default locale per translation group; `"*"` = every row. Default: the default locale. */ locale?: Locale | "*";
} : {};
export type ListQuery<
	K extends CollectionKey,
	W = Collections[K]["with"]
> = {
	where?: Collections[K]["filter"];
	/** `{ createdAt: "desc", title: "asc" }` or the wire form `"-createdAt,title"`. */
	orderBy?: Collections[K]["order"];
	limit?: number;
	offset?: number;
	search?: string;
	with?: W;
	/** Soft-delete filter: `"exclude"` (default), `"include"`, or `"only"`. Non-default modes require `restore` or `delete` access. */
	deleted?: "exclude" | "include" | "only";
} & StatusQuery<K> & LocaleQuery<K>;
/**
* A read. Await it for one answer, or `subscribe` to keep it current: the callback gets the result
* now and again whenever it changes, always as this client's visitor reads it.
*/
export interface Query<T> extends Promise<T> {
	/** The same for the same call with the same arguments: what a cache or a hook keys on. */
	readonly key: string;
	/**
	* Calls `onData` with the result, and again each time it changes. `onError` gets the problem of a
	* read the server refuses (a `get` whose row is missing or unreadable is a 404) and network
	* failures; the subscription continues. `seed` is an answer rendered on the server
	* (`SpacePress\Live\Module::evaluate`): its data is delivered at once and its token sent with the
	* first request. Returns a function that ends the subscription.
	*/
	subscribe(onData: (data: T) => void, onError?: (error: SpacePressError) => void, seed?: {
		token: string;
		data: T;
	}): () => void;
	/**
	* Shows subscribers `update(current)` at once, before the server has answered a write. Call
	* `settle()` when the write succeeded (the change stays until the server's next answer replaces
	* it) or `rollback()` when it failed (subscribers get the server's data back).
	*/
	optimistic(update: (current: T) => T): {
		settle(): void;
		rollback(): void;
	};
}
export interface CollectionClient<K extends CollectionKey> {
	list<const W extends Collections[K]["with"] = Extract<{}, Collections[K]["with"]>>(q?: ListQuery<K, ExactWith<K, W>>): Query<RowWith<K, W>[]>;
	/**
	* One page and the `cursor` of the next (null on the last page): pass it back as `cursor`. A page
	* with `offset` can be awaited but not subscribed to (`subscribe` throws): subscribe by `cursor`.
	*/
	paginate<const W extends Collections[K]["with"] = Extract<{}, Collections[K]["with"]>>(q?: ListQuery<K, ExactWith<K, W>> & {
		cursor?: string | null;
	}): Query<{
		rows: RowWith<K, W>[];
		cursor: string | null;
	}>;
	/** With `locale`, the row of `id`'s translation group in that locale (or its fallback). */
	get<const W extends Collections[K]["with"] = Extract<{}, Collections[K]["with"]>>(id: IdOf<K>, q?: {
		with?: ExactWith<K, W>;
	} & LocaleQuery<K>): Query<RowWith<K, W>>;
	/** How many rows `list` with this filter would return without a limit. */
	count(q?: {
		where?: Collections[K]["filter"];
	} & StatusQuery<K> & LocaleQuery<K>): Query<number>;
	create(data: Collections[K]["insert"]): Promise<Row<K>>;
	/**
	* On a collection, add `_rev` (from a read) to the patch to refuse the update when the row changed
	* since: a 409 `stale_revision`. While someone else has the row open in the editor the update is a
	* 409 `locked`; `takeover: true` takes over their edit lock.
	*/
	update(id: IdOf<K>, patch: Collections[K]["patch"] & WriteConditions): Promise<Row<K>>;
	delete(id: IdOf<K>, options?: WriteConditions): Promise<Row<K>>;
	/** Restores a soft-deleted row (and any cascade-deleted children sharing its deletion group). */
	restore(id: IdOf<K>): Promise<Row<K>>;
	/** Permanently removes the row from storage (default access `"system"`). */
	purge(id: IdOf<K>): Promise<Row<K>>;
	/** `list(q).subscribe(onRows, onError)`. Returns a function that stops watching. */
	watch<const W extends Collections[K]["with"] = Extract<{}, Collections[K]["with"]>>(q: ListQuery<K, ExactWith<K, W>> | undefined, onRows: (rows: RowWith<K, W>[]) => void, onError?: (error: SpacePressError) => void): () => void;
	revisions: {
		/** Newest first. Needs `update` access on the row. */
		list(id: IdOf<K>): Promise<RevisionSummary[]>;
		get(id: IdOf<K>, revisionId: number): Promise<Row<K>>;
		/** Diffs two revisions (by version or revision id) as this viewer may read them. */
		diff(id: IdOf<K>, fromVersion: number, toVersion: number): Promise<RevisionDiff<Row<K>>>;
		/** Runs the update pipeline with the revision as the patch; returns the updated row. */
		restore(id: IdOf<K>, revisionId: number): Promise<Row<K>>;
	};
	/**
	* Save `patch` as the item's staged version: the live row stays as it is until `promote`. One
	* staged version per item, shared by everyone who may update it; each call adds to it. Post
	* kinds only. Every staged call needs `update` access on the row, and answers 404 without it.
	*/
	stage(id: IdOf<K>, patch: Collections[K]["patch"] & WriteConditions): Promise<StagedVersion<K>>;
	/** The staged version: the row as it would be once promoted. 404 when nothing is staged. */
	staged(id: IdOf<K>): Promise<StagedVersion<K>>;
	/** The staged fields whose value differs from the live row, with both values. */
	compare(id: IdOf<K>): Promise<StagedComparison<K>>;
	/**
	* Make the staged version live, as an update of the row by the caller. With `at` (a future ISO
	* time) the promote is scheduled instead, and `at: null` cancels a scheduled one; both return
	* the staged version.
	*/
	promote(id: IdOf<K>, options?: WriteConditions): Promise<Row<K>>;
	promote(id: IdOf<K>, options: {
		at: string | null;
	} & WriteConditions): Promise<StagedVersion<K>>;
	/** End the staged version. It stays in the row's revisions, as `revision`. */
	discard(id: IdOf<K>, options?: WriteConditions): Promise<{
		revision: number;
	}>;
	/** A signed link to the staged version that works without signing in for `ttl` seconds (an hour by default). */
	previewLink(id: IdOf<K>, options?: {
		ttl?: number;
	}): Promise<StagedPreview>;
}
/** A staged version: the row once promoted, the fields that are staged, who staged last. */
/**
* A write's conditions on a collection's row: `_rev`, the token a read returned (the row's own, or a
* staged version's for stage, promote and discard), refuses the write if the row changed since;
* `takeover` takes over another user's edit lock.
*/
export interface WriteConditions {
	_rev?: string;
	takeover?: boolean;
}
export interface StagedVersion<K extends CollectionKey> {
	/** The revision holding it. */
	id: number;
	row: Row<K>;
	fields: (keyof Row<K> & string)[];
	by: {
		id: number;
		name: string;
	} | null;
	at: string;
	/** When a scheduled promote runs, or null. */
	promoteAt: string | null;
	/** The staged version's token, for the next stage, promote or discard. */
	_rev: string;
	/** Why the last scheduled promote did not run. */
	error?: {
		code: string;
		detail: string;
		at: string;
	};
}
export interface StagedComparison<K extends CollectionKey> extends Omit<StagedVersion<K>, "row" | "fields"> {
	changes: { [F in keyof Row<K> & string]: {
		field: F;
		live: Row<K>[F];
		staged: Row<K>[F];
	} }[keyof Row<K> & string][];
}
export interface StagedPreview {
	token: string;
	expiresAt: string;
	/** Reads the staged version without signing in. */
	api: string;
	/** The item's own page showing the staged version, when the kind has a public URL. */
	url: string | null;
}
export interface MediaQuery {
	where?: Record<string, unknown>;
	orderBy?: Record<string, "asc" | "desc"> | string;
	limit?: number;
	offset?: number;
}
export interface MediaClient {
	list(q?: MediaQuery): Promise<Media[]>;
	get(id: number): Promise<Media>;
	/** `multipart/form-data` with fields `file` and `alt`. */
	upload(file: Blob, opts?: {
		alt?: string;
		filename?: string;
	}): Promise<Media>;
	/** Editors only. A new `focal` point (0..1 from the top-left) regenerates every `cover` size. */
	update(id: number, patch: {
		alt?: string | null;
		focal?: {
			x: number;
			y: number;
		} | null;
	}): Promise<Media>;
	delete(id: number): Promise<Media>;
}
export interface FileBucketClient {
	/** `multipart/form-data` field `file`; the bucket's `accept`, `maxBytes` and `create` rule apply. */
	upload(file: Blob, opts?: {
		filename?: string;
	}): Promise<PrivateFile>;
	/** The row with a fresh `url`: a signed download link valid for 5 minutes. */
	get(id: number): Promise<PrivateFile>;
	delete(id: number): Promise<PrivateFile>;
}
export type FilesClient = { readonly [B in Descriptor["buckets"][number]]: FileBucketClient };
export type ActionsClient = { [A in keyof Actions]: {} extends Actions[A]["input"] ? (input?: Actions[A]["input"]) => Promise<Actions[A]["output"]> : (input: Actions[A]["input"]) => Promise<Actions[A]["output"]> };
export type GlobalsClient = { [G in keyof Globals]: {
	get(): Promise<Globals[G]["row"]>;
	update(patch: Globals[G]["patch"]): Promise<Globals[G]["row"]>;
} };
/** The tokens a signed-in client holds (`auth.session()`). */
export interface Session {
	accessToken: string;
	refreshToken: string;
	/** Epoch milliseconds. */
	expiresAt: number;
}
export interface AuthClient {
	/** Redirects to `<issuer>/authorize` (PKCE S256); the promise never settles. */
	signIn(opts?: {
		returnTo?: string;
	}): Promise<never>;
	/** On the redirect URI: exchanges `?code` at `<issuer>/token`, keeps the tokens, returns the user. */
	handleCallback(): Promise<User>;
	/** Starts a guest session (`role: "guest"`) and keeps its tokens. */
	guest(): Promise<User>;
	/** Sends the current guest to the issuer's screens to upgrade in place; never settles. */
	upgrade(): Promise<never>;
	/** The signed-in user (with `member`, the auth collection row, when the app has one), or null. */
	me(): Promise<User | null>;
	/** Revokes the session and forgets the tokens; also signs out at the issuer when `returnTo` is given. */
	signOut(opts?: {
		returnTo?: string;
	}): Promise<void>;
	/** The held tokens, for server-side callers that forward them; null when signed out. */
	session(): Session | null;
}
/** Reference to a query accepted by `client.cache` (a `Query`, an `api.<kind>.list(...)` ref, or a cache key). */
export type CacheTarget<T = unknown> = Query<T> | {
	readonly __sp: "query";
	readonly kind: string;
	readonly op: "list" | "get" | "count" | "paginate";
	readonly id?: string | number;
	readonly args?: Record<string, unknown>;
} | string;
/** Normalized per-page query cache exposed at `client.cache`. */
export interface ClientCache {
	get<T = unknown>(target: CacheTarget<T>): T | undefined;
	set<T = unknown>(target: CacheTarget<T>, valueOrUpdater: T | ((current: T | undefined) => T)): {
		settle(): void;
		rollback(): void;
	};
	optimistic<T = unknown>(target: CacheTarget<T>, update: (current: T) => T): {
		settle(): void;
		rollback(): void;
	};
	updateKind(kind: string, update: (current: unknown, descriptor: {
		kind?: string;
		op: string;
		id?: string | number;
		args?: Record<string, unknown>;
	}) => unknown): {
		settle(): void;
		rollback(): void;
	};
	invalidate(topics?: string | readonly string[]): void;
	revisions(): Record<string, number>;
	applyRevisions(revs: Record<string, number>): string[];
	sync(topics?: Record<string, number>): Promise<{
		status: number;
		revisions: Record<string, number>;
		changed: string[];
	}>;
}
export type Client = { readonly [K in CollectionKey]: CollectionClient<K> } & {
	readonly media: MediaClient;
	readonly files: FilesClient;
	readonly actions: ActionsClient;
	readonly globals: GlobalsClient;
	readonly auth: AuthClient;
	readonly cache: ClientCache;
	/** `GET /wp-json/spacepress/v1`: the app's description (kinds, fields, globals, actions), as `spacepress pull` reads it. */
	schema(): Promise<unknown>;
};
/** One committed transaction's changes, as the runtime's `sp_realtime_changes` hook sends them. */
export interface ChangeNotice {
	id: string;
	at: string;
	/** `ids: null` means "some rows changed": too many to list, or ids withheld from a shared room. */
	changes: {
		collection: string;
		ops: ("create" | "update" | "delete")[];
		ids: (string | number)[] | null;
	}[];
}
/**
* Delivers change notices from the host (Cast, a WebSocket relay, Pusher, ...). SpacePress ships none.
* `connect` starts delivery and returns a stop function; call `status("live")` once notices flow
* and `status("down")` when they stop, so the client polls meanwhile.
*/
export interface RealtimeTransport {
	connect(deliver: (notice: ChangeNotice) => void, status: (state: "live" | "down") => void): () => void;
}
export interface RealtimeOptions {
	/** The transport. Default: the one a host registered with `registerRealtimeTransport`; `false` = polling only. */
	transport?: RealtimeTransport | false;
	/**
	* How often subscriptions ask the server while no transport is live. Default: adaptive, between
	* the bounds the server gives (2 s after a change, growing by half up to 30 s while nothing
	* changes, each wait jittered by 20%). `{ min, max }` sets the bounds, a number a fixed interval,
	* and `false` turns polling off. A hidden tab doesn't poll; it asks once when it is shown again.
	*/
	pollMs?: number | false | {
		min?: number;
		max?: number;
	};
	/**
	* A slow safety refresh while the transport is live, covering a notice the transport lost.
	* Default 60000 with up to ±20% jitter per refresh; `false` turns it off.
	*/
	livePollMs?: number | false;
	/** Enable lightweight `GET /_sync?topics=...` 304 revision checks on poll ticks (default: true). */
	sync?: boolean;
	/** Enable Spacefast Server-Sent Events (`GET /_events?topics=...`) push invalidation (default: auto from page capability). */
	sse?: boolean;
	/** Optional custom `EventSource` constructor (for tests or non-browser runtimes). */
	EventSource?: new (url: string, init?: {
		withCredentials?: boolean;
	}) => EventSourceLike;
}
export interface EventSourceLike {
	readonly readyState: number;
	addEventListener(type: string, listener: (event: {
		data?: string;
		lastEventId?: string;
	}) => void): void;
	removeEventListener?(type: string, listener: (event: {
		data?: string;
		lastEventId?: string;
	}) => void): void;
	close(): void;
}
/** For host scripts: every client on this page, created before or after, uses this transport by default. */
export declare function registerRealtimeTransport(transport: RealtimeTransport): void;
export interface ClientOptions {
	/**
	* The site's REST root: "https://x.test/wp-json" (or "https://x.test/?rest_route=" without pretty
	* permalinks; WordPress names it in the `Link: <…>; rel="https://api.w.org/"` header of every page).
	* The app's API URL ("https://x.test/wp-json/spacepress/v1") is accepted too, and a site URL without
	* either is taken as its `/wp-json`. Default: the root a SpacePress page names for the client, else
	* `/wp-json` on the page's origin.
	*/
	url?: string;
	/**
	* The app API's route below the REST root, when the site serves it somewhere other than
	* `/spacepress/v1` (`sp_api_namespace`). With it, `url` is taken as the REST root as given, so a
	* site with another REST prefix (`https://x.test/api`) works too. A SpacePress page names both.
	*/
	api?: string;
	/**
	* Use what a WordPress page prints for the client (`wp-script-module-data-@spacepress/client`): its
	* REST root and the app API's namespace (unless `url` is given), and a signed-in visitor's REST
	* nonce (unless `fetch`, `headers`, `nonce` or `auth` brings another credential; `true` uses it
	* anyway). Default: on; `false` ignores the page.
	*/
	wordpress?: boolean;
	/** WordPress cookie auth: the REST nonce; sent as `X-WP-Nonce` with `credentials: "same-origin"`. */
	nonce?: string;
	fetch?: typeof fetch;
	/** Extra headers on every request (e.g. `Authorization: Basic ...` for application passwords). They win over the above. */
	headers?: Record<string, string>;
	/** Frontend sign-in (design §6.2). */
	auth?: AuthOptions;
	/** Live updates for `subscribe` and `watch`. */
	realtime?: RealtimeOptions;
}
export interface AuthOptions {
	/** The spacepress-identity OIDC issuer (`https://x.test/identity`). Default: `issuer` from `GET /auth/config`. */
	issuer?: string;
	/** The registered application's client id. */
	clientId?: string;
	/** Where the issuer sends the browser back (the page that calls `handleCallback()`). */
	redirectUri?: string;
	/** Where tokens live: in memory (default) or `sessionStorage` under `spacepress.auth:<base url>`. */
	storage?: "memory" | "session";
	/** A write rejected as unauthenticated while signed out starts a guest session and is retried once. */
	guests?: boolean;
}
/** RFC 9457 problem document, as the runtime sends it. */
export interface Problem {
	type: string;
	title: string;
	status: number;
	code: string;
	detail: string;
	pointer?: string;
}
/** Thrown for every non-2xx response; the fields are the problem document. Network failures: status 0, code "network". */
export declare class SpacePressError extends Error {
	readonly status: number;
	readonly code: string;
	readonly detail: string;
	readonly title: string;
	readonly type: string;
	readonly pointer?: string;
	constructor(problem: Problem);
}
export declare function createClient(options?: ClientOptions): Client;
/**
* Runs `read` now and again whenever one of `collections` (schema keys) changes, while `client`'s
* transport is live, or on its polling interval otherwise. For reads a `subscribe` can't express:
* an action's result, a global. Returns a function that stops watching.
*/
export declare function watch<T>(client: Client, collections: readonly CollectionKey[], read: () => Promise<T>, onResult: (value: T) => void, onError?: (error: SpacePressError) => void): () => void;
export {};
