<?php

declare(strict_types=1);

namespace SpacePress;

/** The one ordered list of runtime feature modules, registered once per process. */
final class Features {

	// Attestation runs before Media\Module so freshness digests hash decoded storage values before
	// Files::populate expands file IDs, and before FieldAccess masks hidden fields.
	private const MODULES           = array( Attestation::class, Media\Module::class, Sync\Module::class, Abilities\Module::class, Jobs\Module::class, RateLimit::class, FieldAccess::class, Auth\Module::class, Locale\Module::class, Realtime\Module::class, Render\Cache::class, Render\Prebuilt::class, Render\Revalidate::class, OpenApi::class, Search\Module::class, RuntimeSchema\Module::class, Live\Module::class );
	private static bool $registered = false;

	public static function register(): void {
		if ( self::$registered ) {
			return;
		}
		foreach ( self::MODULES as $module ) {
			$module::register();
		}
		self::$registered = true;
	}
}
