<?php

declare(strict_types=1);

namespace SpacePress\Identity\Vendor\AESKW;

final class A256KW implements Wrapper
{
    use AESKW;

    protected static function getMethod(): string
    {
        return 'aes-256-ecb';
    }
}
