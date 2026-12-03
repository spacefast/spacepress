<?php
// Identity code reads the time through unqualified time() calls, so this namespaced function stands
// in for it when a suite requires this file before WordPress loads. Unpinned, it is the real clock.
declare(strict_types=1);

namespace Zero\Identity;

final class TestClock
{
    public static ?int $now = null;
    /** After this many more reads, the pinned clock moves to $then. */
    public static int $reads = 0;
    public static int $then = 0;
}

function time(): int
{
    if (TestClock::$now === null) {
        return \time();
    }
    $now = TestClock::$now;
    if (TestClock::$reads > 0 && --TestClock::$reads === 0) {
        TestClock::$now = TestClock::$then;
    }
    return $now;
}
