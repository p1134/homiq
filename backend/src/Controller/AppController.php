<?php
namespace App\Controller;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use App\Service\FirebaseService;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

class AppController extends AbstractController
{
    #[Route('/api/aktualne', name: 'api_aktualne')]
    public function index(FirebaseService $firebase): JsonResponse
    {
        // $data = $firebase->list('/pomiar');
        $data = $firebase->getLast('/pomiar');
        // print_r($data);
        return $this->json($data);
    }
}
