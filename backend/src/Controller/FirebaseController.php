<?php

namespace App\Controller;

use App\Service\FirebaseService;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;

final class FirebaseController extends AbstractController
{

    #[Route('/firebase', name: 'firebase_list')]
public function list(FirebaseService $firebase): JsonResponse
{
    $data = $firebase->list('/pomiar');
    return $this->json($data);
}
}
