<?php

namespace App\Service;

use DateTime;
use Kreait\Firebase\Factory;
use Kreait\Firebase\Database;
use Symfony\Component\HttpKernel\KernelInterface;

class FirebaseService
{
    private Database $database;

    public function __construct(KernelInterface $kernel)
    {
        $relativePath = $_ENV['FIREBASE_CREDENTIALS_PATH'];
        $absolutePath = $kernel->getProjectDir() . DIRECTORY_SEPARATOR . $relativePath;

        if (!file_exists($absolutePath) || !is_readable($absolutePath)) {
            throw new \RuntimeException("Plik Firebase credentials nieczytelny lub nie istnieje: $absolutePath");
        }

        $dbUri = $_ENV['FIREBASE_DB_URI'];

        $factory = (new Factory())
            ->withServiceAccount($absolutePath)
            ->withDatabaseUri($dbUri);

        $this->database = $factory->createDatabase();
    }
    

    public function get(string $path): mixed
    {
        return $this->database->getReference($path)->getValue();
    }

    public function set(string $path, mixed $data): void
    {
        $this->database->getReference($path)->set($data);
    }

    public function push(string $path, mixed $data): void
    {
        $this->database->getReference($path)->push($data);
    }

    public function list(string $path): array
    {
        $value = $this->database->getReference($path)->getValue();
        return is_array($value) ? $value : [];
    }

    public function getLast(string $path): array
    {
        $value = $this->database->getReference($path)->getValue();
        $data = array_reverse($value);
        $today = $data[array_key_first($data)];
        $last = $today[array_key_last($today)];

        return is_array($last) ? $last : [];
    }
    public function getLastDate(string $path):DateTime
    {
        $value = $this->database->getReference($path)->getValue();
        $data = array_reverse($value);

        $date = array_keys($data);
        $date = $date[0];
        $date = new DateTime($date);

        return $date;
    }
    public function getLastHour(string $path):DateTime
    {
        $value = $this->database->getReference($path)->getValue();
        $data = array_reverse($value);
        $today = $data[array_key_first($data)];

        $hour = array_reverse($today);
        $hour = array_keys($hour);
        $hour = $hour[0];
        $hour = new DateTime($hour);
        dd($hour);
        return $hour;
    }
}

