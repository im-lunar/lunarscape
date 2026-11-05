---
title: Understanding Neural Networks
description: My notes on the fundamentals of neural networks.
date: 2026-11-04
tags:
  - AI
  - ML
published: true
---

## Introduction

At its core, a neural network is not magic — it is simply a mathematical function that maps an input vector to an output vector:

$$f(X) = \hat{Y}$$

What makes it powerful is that instead of a human manually programming the rules of this function, the network learns the optimal parameters from data through iterative optimization.

---

## The Artificial Neuron (Perceptron)

The fundamental building block of any deep learning architecture is the artificial neuron. It performs two basic operations:

1. **Linear Combination:** Multiplies each input $x_i$ by an adjustable weight $w_i$, sums them together, and adds a bias term $b$.
2. **Non-linear Activation:** Passes that weighted sum through an activation function $\sigma(z)$.

Mathematically:

$$z = \sum_{i=1}^{n} (w_i \cdot x_i) + b = W^T X + b$$

$$a = \sigma(z)$$

### Why Do We Need the Activation Function?
If we omitted the activation function $\sigma(z)$, stacking 100 neural network layers would just be multiplying linear transformations together. A sequence of linear operations is mathematically equivalent to a single linear operation:

$$W_2(W_1 X + b_1) + b_2 = (W_2 W_1) X + (W_2 b_1 + b_2)$$

Without non-linear activation functions like **ReLU** ($\max(0, z)$) or **GELU**, deep neural networks could never learn curved decision boundaries or complex patterns.

---

## How Neural Networks Learn

Learning in a neural network consists of a closed feedback loop composed of three steps:

### 1. The Forward Pass
Inputs flow from left to right through the network layers. Each layer computes its weighted sums and activations until the output layer produces a prediction $\hat{y}$.

### 2. Computing the Loss (Error)
We measure how far our prediction was from the actual target using a **Loss Function** (such as Mean Squared Error or Cross-Entropy):

$$\mathcal{L}(y, \hat{y}) = \frac{1}{2}(y - \hat{y})^2$$

### 3. Backpropagation and Gradient Descent
To improve the network, we need to know: *“If I tweak weight $w_{ij}$ by a tiny amount, how does the total error change?”*

This is calculated using the calculus **Chain Rule**:

$$\frac{\partial \mathcal{L}}{\partial w} = \frac{\partial \mathcal{L}}{\partial \hat{y}} \cdot \frac{\partial \hat{y}}{\partial z} \cdot \frac{\partial z}{\partial w}$$

Once we have the gradient $\nabla \mathcal{L}$, we update every weight in the opposite direction of the slope using **Gradient Descent**:

$$w \leftarrow w - \eta \cdot \frac{\partial \mathcal{L}}{\partial w}$$

*(where $\eta$ is our learning rate).*

---
## Conclusion

Every modern breakthrough in artificial intelligence — from Transformer LLMs to computer vision systems — is fundamentally built on this exact mechanism:
- Forward propagation of matrix products.
- Error evaluation via a loss objective.
- Gradient propagation through backward differentiation.

Deep learning is just calculus and linear algebra running at massive parallel scale.