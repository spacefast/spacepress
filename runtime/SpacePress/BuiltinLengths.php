<?php

declare(strict_types=1);

namespace SpacePress;

/** The `length` of JavaScript's own functions, as Node 22 gives them: `Math.max.length` is 2. */
final class BuiltinLengths {

	/** By length, `Owner:method` for a method and `static:Owner:method` for a function on the object itself. */
	private const NAMES = array(
		0 => 'AbortController:abort AbortSignal:throwIfAborted Array:entries Array:flat Array:keys Array:pop
			Array:reverse Array:shift Array:toLocaleString Array:toReversed Array:toString Array:values
			BigInt:toLocaleString BigInt:toString BigInt:valueOf Boolean:toString Boolean:valueOf Date:getDate
			Date:getDay Date:getFullYear Date:getHours Date:getMilliseconds Date:getMinutes Date:getMonth
			Date:getSeconds Date:getTime Date:getTimezoneOffset Date:getUTCDate Date:getUTCDay
			Date:getUTCFullYear Date:getUTCHours Date:getUTCMilliseconds Date:getUTCMinutes Date:getUTCMonth
			Date:getUTCSeconds Date:getYear Date:toDateString Date:toGMTString Date:toISOString
			Date:toLocaleDateString Date:toLocaleString Date:toLocaleTimeString Date:toString Date:toTimeString
			Date:toUTCString Date:valueOf Error:toString Function:toString Iterator:next Iterator:return Iterator:toArray Map:clear Map:entries
			Map:keys Map:values Number:toLocaleString Number:valueOf Object:toLocaleString Object:toString
			Object:valueOf RegExp:toString Set:clear Set:entries Set:keys Set:values String:big String:blink
			String:bold String:fixed String:isWellFormed String:italics String:normalize String:small
			String:strike String:sub String:sup String:toLocaleLowerCase String:toLocaleUpperCase
			String:toLowerCase String:toString String:toUpperCase String:toWellFormed String:trim String:trimEnd
			String:trimLeft String:trimRight String:trimStart String:valueOf Symbol:toString Symbol:valueOf
			URL:toJSON URL:toString URLSearchParams:entries URLSearchParams:keys URLSearchParams:sort
			URLSearchParams:toString URLSearchParams:values static:Array:of static:Date:now static:Math:random
			static:Promise:withResolvers',
		1 => 'Array:at Array:concat Array:every Array:fill Array:filter Array:find Array:findIndex Array:findLast
			Array:findLastIndex Array:flatMap Array:forEach Array:includes Array:indexOf Array:join
			Array:lastIndexOf Array:map Array:push Array:reduce Array:reduceRight Array:some Array:sort
			Array:toSorted Array:unshift Date:setDate Date:setMilliseconds Date:setTime Date:setUTCDate
			Date:setUTCMilliseconds Date:setYear Date:toJSON Function:bind Function:call Iterator:drop
			Iterator:every Iterator:filter Iterator:find Iterator:flatMap Iterator:forEach Iterator:map
			Iterator:reduce Iterator:some Iterator:take Map:delete Map:forEach Map:get Map:has
			Number:toExponential Number:toFixed Number:toPrecision Number:toString Object:__lookupGetter__
			Object:__lookupSetter__ Object:hasOwnProperty Object:isPrototypeOf Object:propertyIsEnumerable
			Promise:catch Promise:finally RegExp:exec RegExp:test Set:add Set:delete Set:difference Set:forEach
			Set:has Set:intersection Set:isDisjointFrom Set:isSubsetOf Set:isSupersetOf Set:symmetricDifference
			Set:union String:anchor String:at String:charAt String:charCodeAt String:codePointAt String:concat
			String:endsWith String:fontcolor String:fontsize String:includes String:indexOf String:lastIndexOf
			String:link String:localeCompare String:match String:matchAll String:padEnd String:padStart
			String:repeat String:search String:startsWith URLSearchParams:delete URLSearchParams:forEach
			URLSearchParams:get URLSearchParams:getAll URLSearchParams:has WeakMap:delete WeakMap:get WeakMap:has
			WeakSet:add WeakSet:delete WeakSet:has static:Array:from static:Array:fromAsync static:Array:isArray
			static:Date:parse static:Math:abs static:Math:acos static:Math:acosh static:Math:asin
			static:Math:asinh static:Math:atan static:Math:atanh static:Math:cbrt static:Math:ceil
			static:Math:clz32 static:Math:cos static:Math:cosh static:Math:exp static:Math:expm1
			static:Math:floor static:Math:fround static:Math:log static:Math:log10 static:Math:log1p
			static:Math:log2 static:Math:round static:Math:sign static:Math:sin static:Math:sinh static:Math:sqrt
			static:Math:tan static:Math:tanh static:Math:trunc static:Number:isFinite static:Number:isInteger
			static:Number:isNaN static:Number:isSafeInteger static:Number:parseFloat static:Object:entries
			static:Object:freeze static:Object:fromEntries static:Object:getOwnPropertyDescriptors
			static:Object:getOwnPropertyNames static:Object:getOwnPropertySymbols static:Object:getPrototypeOf
			static:Object:isFrozen static:Object:keys static:Object:values static:Promise:all
			static:Promise:allSettled static:Promise:any static:Promise:race static:Promise:reject
			static:Promise:resolve static:Reflect:ownKeys static:String:fromCharCode static:String:fromCodePoint
			static:String:raw static:Symbol:for static:Symbol:keyFor',
		2 => 'Array:copyWithin Array:slice Array:splice Array:toSpliced Array:with Date:setMonth Date:setSeconds
			Date:setUTCMonth Date:setUTCSeconds Function:apply Map:set Object:__defineGetter__
			Object:__defineSetter__ Promise:then RegExp:compile String:replace String:replaceAll String:slice
			String:split String:substr String:substring URLSearchParams:append URLSearchParams:set WeakMap:set
			static:JSON:parse static:Map:groupBy static:Math:atan2 static:Math:hypot static:Math:imul
			static:Math:max static:Math:min static:Math:pow static:Number:parseInt static:Object:assign
			static:Object:create static:Object:defineProperties static:Object:getOwnPropertyDescriptor
			static:Object:groupBy static:Object:hasOwn static:Object:is static:Reflect:has',
		3 => 'Date:setFullYear Date:setMinutes Date:setUTCFullYear Date:setUTCMinutes static:JSON:stringify
			static:Object:defineProperty static:Reflect:apply',
		4 => 'Date:setHours Date:setUTCHours',
		7 => 'static:Date:UTC',
	);

	/** @var ?array<string, int> */
	private static ?array $lengths = null;

	/** Null for a function whose length isn't known. */
	public static function of( string $key ): ?int {
		if ( null === self::$lengths ) {
			self::$lengths = array();
			foreach ( self::NAMES as $length => $names ) {
				self::$lengths += array_fill_keys( (array) preg_split( '/\s+/', $names ), $length );
			}
		}
		return self::$lengths[ $key ] ?? null;
	}
}
