/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  name: string;
  price: string;
  category: 'billiard' | 'snooker' | 'home' | 'club';
  image: string;
  description: string;
  specs: {
    dimensions: string;
    cloth: string;
    stone: string;
    wood: string;
  };
  discount?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  avatar: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}
