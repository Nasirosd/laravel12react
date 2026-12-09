<?php

namespace App\Http\Controllers;

use App\Models\Student;
use Illuminate\Http\Request;
use Inertia\Inertia;

class FrontendController extends Controller
{
    public function home(){
        $data['students'] = Student::all();
        $data['title'] ="home page";
        $data['msg'] ="tobay goog  movment";
        $data['good'] =['nasir','food','nice'];
    return  Inertia::render ('Home',$data);

    }
    //  public function About(){
    // return  Inertia::render ('About');
    // }
    //  public function Contact(){
    // return  Inertia::render ('Contact');
    // }
}

